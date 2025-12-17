import { createTRPCRouter, privateProcedure } from "~/server/api/trpc";
import { TRPCError } from "@trpc/server";
import { checkIfSubscribed } from "~/shared/hooks/useUserSubscription";
import { z } from "zod";

// Package types for subscription
const packageSchema = z.enum(["starter", "pro"]);

const createPremiumCheckoutSchema = z.object({
  package: packageSchema,
});

export const paymentsRouter = createTRPCRouter({
  createPremiumCheckout: privateProcedure
    .input(createPremiumCheckoutSchema)
    .mutation(async ({ ctx, input }) => {
      // TODO: Implement payment provider checkout
      // This will be implemented when integrating a payment provider
      throw new TRPCError({
        code: "NOT_IMPLEMENTED",
        message: "Payment provider not configured",
      });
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

    // TODO: Implement cancellation with payment provider
    await ctx.db.subscriptions.update({
      where: {
        profileId: ctx.user.id,
      },
      data: {
        status: "cancelled",
      },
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
      },
    });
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

    // TODO: Return payment provider's customer portal URL
    return subscription.updatePaymentUrl;
  }),
});
