import { createTRPCRouter, privateProcedure } from "~/server/api/trpc";
import { env } from "~/env.mjs";
import { TRPCError } from "@trpc/server";
import { checkIfSubscribed } from "~/shared/hooks/useUserSubscription";
import { z } from "zod";

// Package types for subscription
const packageSchema = z.enum(["starter", "pro"]);
type PackageType = z.infer<typeof packageSchema>;

const createPremiumCheckoutSchema = z.object({
  package: packageSchema,
});

export const paymentsRouter = createTRPCRouter({
  createPremiumCheckout: privateProcedure
    .input(createPremiumCheckoutSchema)
    .mutation(async ({ ctx, input }) => {
      // Get the appropriate Gumroad product ID based on package type
      const productId =
        input.package === "starter"
          ? env.GUMROAD_STARTER_PRODUCT_ID
          : env.GUMROAD_PRO_PRODUCT_ID;

      // Generate Gumroad checkout URL with userId in URL params
      // The userId will be captured via Gumroad's custom fields during checkout
      const baseUrl = `https://gum.co/${productId}`;
      const checkoutUrl = `${baseUrl}?wanted=true&userId=${ctx.user.id}`;
      return checkoutUrl;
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

    // For Gumroad, cancellation is handled by users through their Gumroad library
    // We just update the local status to indicate pending cancellation
    // The actual cancellation will be confirmed via webhook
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

    // Return Gumroad's library page where users can manage their subscriptions
    return "https://gumroad.com/library";
  }),
});
