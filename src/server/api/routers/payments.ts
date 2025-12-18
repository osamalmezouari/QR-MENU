import { createTRPCRouter, privateProcedure } from "~/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { checkIfSubscribed } from "~/shared/hooks/useUserSubscription";
import { z } from "zod";
import { env } from "~/env.mjs";
import { Paddle, Environment } from "@paddle/paddle-node-sdk";

// Initialize Paddle client
// Note: Use Environment.sandbox for test API keys, Environment.production for live
const paddleClient = new Paddle(env.PADDLE_API_KEY, {
  environment: Environment.sandbox, // TODO: Change to Environment.production for live
});

// Package types for subscription
const packageSchema = z.enum(["starter", "pro"]);

const createPremiumCheckoutSchema = z.object({
  package: packageSchema,
});

// Map package names to Paddle price IDs
const getPriceId = (packageType: "starter" | "pro"): string => {
  if (packageType === "starter") {
    return env.PADDLE_STARTER_PRICE_ID;
  }
  return env.PADDLE_PRO_PRICE_ID;
};

export const paymentsRouter = createTRPCRouter({
  createPremiumCheckout: privateProcedure
    .input(createPremiumCheckoutSchema)
    .mutation(async ({ ctx, input }) => {
      const priceId = getPriceId(input.package);
      const user = ctx.user;

      console.log("Creating Paddle checkout:", {
        priceId,
        userId: user.id,
        package: input.package,
      });

      try {
        // Create a Paddle transaction for hosted checkout
        // We don't pass customer directly - Paddle will handle customer creation at checkout
        const transaction = await paddleClient.transactions.create({
          items: [
            {
              priceId: priceId,
              quantity: 1,
            },
          ],
          customData: {
            userId: user.id,
            package: input.package,
            email: user.email || "",
          },
        });

        console.log(
          "Paddle transaction created:",
          transaction.id,
          transaction.checkout?.url,
        );

        // Return the checkout URL from the transaction
        if (transaction.checkout?.url) {
          return {
            checkoutUrl: transaction.checkout.url,
            transactionId: transaction.id,
          };
        }

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "No checkout URL returned from Paddle",
        });
      } catch (error) {
        console.error("Paddle checkout error:", error);
        // Log more details if it's a Paddle SDK error
        if (error instanceof Error) {
          console.error("Error name:", error.name);
          console.error("Error message:", error.message);
          console.error("Error stack:", error.stack);
        }
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: `Failed to create checkout session: ${
            error instanceof Error ? error.message : "Unknown error"
          }`,
        });
      }
    }),

  cancelSubscription: privateProcedure.mutation(async ({ ctx }) => {
    const subscription = await ctx.db.subscriptions.findFirst({
      where: {
        profileId: ctx.user.id,
      },
    });

    if (!subscription || subscription.status !== "active") {
      throw new TRPCError({
        code: "CONFLICT",
        message: "Subscription not found or not active",
      });
    }

    // Cancel the subscription with Paddle
    if (subscription.subscriptionId) {
      try {
        await paddleClient.subscriptions.cancel(subscription.subscriptionId, {
          effectiveFrom: "next_billing_period",
        });
      } catch (error) {
        console.error("Paddle cancellation error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to cancel subscription with payment provider",
        });
      }
    }

    // Update local database
    await ctx.db.subscriptions.update({
      where: {
        profileId: ctx.user.id,
      },
      data: {
        status: "cancelled",
      },
    });
  }),

  // Pause subscription
  pauseSubscription: privateProcedure.mutation(async ({ ctx }) => {
    const subscription = await ctx.db.subscriptions.findFirst({
      where: {
        profileId: ctx.user.id,
      },
    });

    if (!subscription || subscription.status !== "active") {
      throw new TRPCError({
        code: "CONFLICT",
        message: "Subscription not found or not active",
      });
    }

    // Pause the subscription with Paddle
    if (subscription.subscriptionId) {
      try {
        await paddleClient.subscriptions.pause(subscription.subscriptionId, {
          effectiveFrom: "next_billing_period",
        });
      } catch (error) {
        console.error("Paddle pause error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to pause subscription with payment provider",
        });
      }
    }

    // Update local database
    await ctx.db.subscriptions.update({
      where: {
        profileId: ctx.user.id,
      },
      data: {
        status: "paused",
        pausedAt: new Date(),
      },
    });

    return { success: true };
  }),

  // Resume subscription
  resumeSubscription: privateProcedure.mutation(async ({ ctx }) => {
    const subscription = await ctx.db.subscriptions.findFirst({
      where: {
        profileId: ctx.user.id,
      },
    });

    if (!subscription || subscription.status !== "paused") {
      throw new TRPCError({
        code: "CONFLICT",
        message: "Subscription not found or not paused",
      });
    }

    // Resume the subscription with Paddle
    if (subscription.subscriptionId) {
      try {
        await paddleClient.subscriptions.resume(subscription.subscriptionId, {
          effectiveFrom: "immediately",
        });
      } catch (error) {
        console.error("Paddle resume error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to resume subscription with payment provider",
        });
      }
    }

    // Update local database
    await ctx.db.subscriptions.update({
      where: {
        profileId: ctx.user.id,
      },
      data: {
        status: "active",
        pausedAt: null,
      },
    });

    return { success: true };
  }),

  // Update subscription plan (upgrade/downgrade)
  updateSubscriptionPlan: privateProcedure
    .input(z.object({ newPlan: packageSchema }))
    .mutation(async ({ ctx, input }) => {
      const subscription = await ctx.db.subscriptions.findFirst({
        where: {
          profileId: ctx.user.id,
        },
      });

      if (!subscription || !checkIfSubscribed(subscription.status)) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "No active subscription found",
        });
      }

      // Check if subscription is on trial - Paddle may have restrictions
      const status = subscription.status as string;
      if (status === "on_trial" || status === "trialing") {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message:
            "Cannot change plan during trial period. Please wait until your trial ends or contact support.",
        });
      }

      const newPriceId = getPriceId(input.newPlan);

      // Update the subscription with Paddle
      if (subscription.subscriptionId) {
        try {
          console.log("Updating subscription:", {
            subscriptionId: subscription.subscriptionId,
            newPriceId,
            newPlan: input.newPlan,
          });

          await paddleClient.subscriptions.update(subscription.subscriptionId, {
            items: [
              {
                priceId: newPriceId,
                quantity: 1,
              },
            ],
            prorationBillingMode: "prorated_immediately",
          });
        } catch (error) {
          console.error("Paddle plan update error:", error);
          // Log full error details
          if (error && typeof error === "object") {
            console.error("Full error object:", JSON.stringify(error, null, 2));
          }
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: `Failed to update subscription plan: ${
              error instanceof Error ? error.message : "Unknown error"
            }`,
          });
        }
      } else {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "No subscription ID found. Please contact support.",
        });
      }

      // Update local database
      await ctx.db.subscriptions.update({
        where: {
          profileId: ctx.user.id,
        },
        data: {
          planType: input.newPlan,
        },
      });

      return { success: true, newPlan: input.newPlan };
    }),

  // Preview plan change (for showing proration)
  previewPlanChange: privateProcedure
    .input(z.object({ newPlan: packageSchema }))
    .query(async ({ ctx, input }) => {
      const subscription = await ctx.db.subscriptions.findFirst({
        where: {
          profileId: ctx.user.id,
        },
      });

      if (!subscription || !checkIfSubscribed(subscription.status)) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "No active subscription found",
        });
      }

      const newPriceId = getPriceId(input.newPlan);

      // Preview the subscription update with Paddle
      if (subscription.subscriptionId) {
        try {
          const preview = await paddleClient.subscriptions.previewUpdate(
            subscription.subscriptionId,
            {
              items: [
                {
                  priceId: newPriceId,
                  quantity: 1,
                },
              ],
              prorationBillingMode: "prorated_immediately",
            },
          );

          return {
            immediateTransaction: preview.immediateTransaction,
            nextBilledAt: preview.nextBilledAt,
            recurringTransactionDetails: preview.recurringTransactionDetails,
          };
        } catch (error) {
          console.error("Paddle preview error:", error);
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Failed to preview plan change",
          });
        }
      }

      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "No subscription ID found",
      });
    }),

  getSubscriptionInfo: privateProcedure.query(async ({ ctx }) => {
    return ctx.db.subscriptions.findFirst({
      where: {
        profileId: ctx.user.id,
      },
      select: {
        endsAt: true,
        renewsAt: true,
        status: true,
        updatePaymentUrl: true,
        planType: true,
        pausedAt: true,
      },
    });
  }),

  // Get transaction history
  getTransactionHistory: privateProcedure.query(async ({ ctx }) => {
    return ctx.db.transactions.findMany({
      where: {
        profileId: ctx.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        transactionId: true,
        planType: true,
        amount: true,
        currency: true,
        status: true,
        invoiceUrl: true,
        createdAt: true,
        billingPeriodStart: true,
        billingPeriodEnd: true,
      },
    });
  }),

  // TEST ONLY: Cancel trial directly without Paddle
  cancelTrial: privateProcedure.mutation(async ({ ctx }) => {
    const subscription = await ctx.db.subscriptions.findFirst({
      where: {
        profileId: ctx.user.id,
      },
    });

    if (!subscription) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "No subscription found",
      });
    }

    // Directly update the subscription to cancelled in the database
    await ctx.db.subscriptions.delete({
      where: {
        profileId: ctx.user.id,
      },
    });

    return { success: true };
  }),

  getCustomerPortalUrl: privateProcedure.query(async ({ ctx }) => {
    const subscription = await ctx.db.subscriptions.findFirst({
      where: {
        profileId: ctx.user.id,
      },
    });

    const isSubscribed = checkIfSubscribed(subscription?.status);

    if (!subscription || !isSubscribed) {
      throw new TRPCError({
        code: "CONFLICT",
        message: "Subscription not found or not active",
      });
    }

    // Return the stored update payment URL
    // The webhook will populate this when the subscription is created
    return subscription.updatePaymentUrl;
  }),
});
