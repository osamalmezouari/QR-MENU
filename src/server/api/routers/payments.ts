import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { createTRPCRouter, privateProcedure } from "~/server/api/trpc";
import { paddle } from "~/lib/paddle";

/**
 * Payments router for Paddle subscription management
 */
export const paymentsRouter = createTRPCRouter({
  /**
   * Get the current user's subscription from Paddle
   * Returns subscription details if found, or null if no subscription exists
   */
  getUserSubscription: privateProcedure.query(async ({ ctx }) => {
    const userEmail = ctx.user.email;

    if (!userEmail) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "User email is required",
      });
    }

    console.log("[Paddle] Fetching subscription for email:", userEmail);

    try {
      // Step 1: Find customer by email
      console.log("[Paddle] Step 1: Listing customers...");
      const customerCollection = paddle.customers.list({ email: [userEmail] });
      const customers = await customerCollection.next();
      console.log("[Paddle] Customers found:", customers?.length ?? 0);

      if (!customers || customers.length === 0) {
        // No customer found - user hasn't made any payments yet
        console.log("[Paddle] No customer found for this email");
        return null;
      }

      const customer = customers[0];
      if (!customer) {
        return null;
      }

      console.log("[Paddle] Customer ID:", customer.id);

      // Step 2: Get subscriptions for this customer
      console.log("[Paddle] Step 2: Listing subscriptions...");
      const subscriptionCollection = paddle.subscriptions.list({
        customerId: [customer.id],
      });
      const subscriptions = await subscriptionCollection.next();
      console.log("[Paddle] Subscriptions found:", subscriptions?.length ?? 0);

      if (!subscriptions || subscriptions.length === 0) {
        // Customer exists but has no subscriptions
        console.log("[Paddle] Customer exists but no subscriptions");
        return null;
      }

      // Get the first active subscription (most recent)
      const activeSubscription = subscriptions.find(
        (sub) =>
          sub.status === "active" ||
          sub.status === "trialing" ||
          sub.status === "past_due",
      );

      if (!activeSubscription) {
        console.log("[Paddle] No active subscription found");
        return null;
      }

      console.log("[Paddle] Active subscription:", activeSubscription.id);

      // Return simplified subscription data
      return {
        id: activeSubscription.id,
        status: activeSubscription.status,
        customerId: customer.id,
        customerEmail: customer.email,
        currentBillingPeriod: activeSubscription.currentBillingPeriod,
        nextBilledAt: activeSubscription.nextBilledAt,
        startedAt: activeSubscription.startedAt,
        items: activeSubscription.items.map((item) => ({
          priceId: item.price?.id,
          productId: item.price?.productId,
          quantity: item.quantity,
          unitPrice: item.price?.unitPrice,
        })),
        scheduledChange: activeSubscription.scheduledChange,
      };
    } catch (error: unknown) {
      console.error("[Paddle] Error details:", error);

      // Log specific error details for debugging
      if (error && typeof error === "object") {
        const paddleError = error as {
          type?: string;
          code?: string;
          detail?: string;
          documentationUrl?: string;
        };
        console.error("[Paddle] Error type:", paddleError.type);
        console.error("[Paddle] Error code:", paddleError.code);
        console.error("[Paddle] Error detail:", paddleError.detail);
        console.error("[Paddle] Documentation:", paddleError.documentationUrl);
      }

      // Return null instead of throwing to gracefully handle API errors
      return null;
    }
  }),

  /**
   * Schedule a subscription cancellation at the end of the current billing period
   */
  scheduleCancellation: privateProcedure
    .input(
      z.object({
        subscriptionId: z.string(),
      }),
    )
    .mutation(async ({ input }) => {
      const { subscriptionId } = input;

      console.log(
        "[Paddle] Scheduling cancellation for subscription:",
        subscriptionId,
      );

      try {
        // Cancel at the end of the billing period
        const result = await paddle.subscriptions.cancel(subscriptionId, {
          effectiveFrom: "next_billing_period",
        });

        console.log("[Paddle] Cancellation scheduled successfully:", result.id);

        return {
          success: true,
          scheduledChange: result.scheduledChange,
        };
      } catch (error: unknown) {
        console.error("[Paddle] Error scheduling cancellation:", error);

        if (error && typeof error === "object") {
          const paddleError = error as {
            type?: string;
            code?: string;
            detail?: string;
          };
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: paddleError.detail || "Failed to schedule cancellation",
          });
        }

        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to schedule cancellation",
        });
      }
    }),

  /**
   * Get all transactions for the current user from Paddle
   */
  getUserTransactions: privateProcedure.query(async ({ ctx }) => {
    const userEmail = ctx.user.email;

    if (!userEmail) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "User email is required",
      });
    }

    console.log("[Paddle] Fetching transactions for email:", userEmail);

    try {
      // Step 1: Find customer by email
      const customerCollection = paddle.customers.list({ email: [userEmail] });
      const customers = await customerCollection.next();

      if (!customers || customers.length === 0) {
        console.log("[Paddle] No customer found for this email");
        return [];
      }

      const customer = customers[0];
      if (!customer) {
        return [];
      }

      console.log("[Paddle] Customer ID:", customer.id);

      // Step 2: Get all transactions for this customer
      const transactionCollection = paddle.transactions.list({
        customerId: [customer.id],
      });

      const transactions = await transactionCollection.next();
      console.log("[Paddle] Transactions found:", transactions?.length ?? 0);

      if (!transactions || transactions.length === 0) {
        return [];
      }

      // Return simplified transaction data
      return transactions.map((tx) => ({
        id: tx.id,
        status: tx.status,
        createdAt: tx.createdAt,
        updatedAt: tx.updatedAt,
        billedAt: tx.billedAt,
        invoiceNumber: tx.invoiceNumber,
        origin: tx.origin,
        details: {
          totals: tx.details?.totals
            ? {
                total: tx.details.totals.total,
                subtotal: tx.details.totals.subtotal,
                tax: tx.details.totals.tax,
                discount: tx.details.totals.discount,
                currencyCode: tx.currencyCode,
              }
            : null,
          lineItems:
            tx.details?.lineItems?.map((item) => ({
              id: item.id,
              priceId: item.priceId,
              quantity: item.quantity,
              productName: item.product?.name,
              unitTotals: item.unitTotals
                ? {
                    total: item.unitTotals.total,
                    subtotal: item.unitTotals.subtotal,
                  }
                : null,
            })) ?? [],
        },
      }));
    } catch (error: unknown) {
      console.error("[Paddle] Error fetching transactions:", error);

      if (error && typeof error === "object") {
        const paddleError = error as {
          type?: string;
          code?: string;
          detail?: string;
        };
        console.error("[Paddle] Error detail:", paddleError.detail);
      }

      return [];
    }
  }),
});
