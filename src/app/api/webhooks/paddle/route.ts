import { NextRequest, NextResponse } from "next/server";
import { env } from "~/env.mjs";
import { db } from "~/server/db";
import crypto from "crypto";

// Paddle webhook event types we care about
type PaddleEventType =
  | "subscription.created"
  | "subscription.updated"
  | "subscription.canceled"
  | "subscription.activated"
  | "subscription.paused"
  | "subscription.resumed"
  | "subscription.trialing"
  | "transaction.completed";

interface PaddleWebhookEvent {
  event_type: PaddleEventType;
  data: {
    id: string;
    customer_id?: string;
    status?: string;
    subscription_id?: string;
    custom_data?: {
      userId?: string;
      package?: string;
      email?: string;
    };
    current_billing_period?: {
      starts_at: string;
      ends_at: string;
    };
    billing_period?: {
      starts_at: string;
      ends_at: string;
    };
    scheduled_change?: {
      action: string;
      effective_at: string;
    } | null;
    management_urls?: {
      update_payment_method?: string;
      cancel?: string;
    };
    items?: Array<{
      price?: {
        id: string;
        description?: string;
        unit_price?: {
          amount: string;
          currency_code: string;
        };
      };
    }>;
    details?: {
      totals?: {
        total: string;
        currency_code: string;
      };
    };
    invoice_id?: string;
    invoice_number?: string;
  };
}

// Verify Paddle webhook signature
function verifyPaddleSignature(
  rawBody: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature) return false;

  try {
    // Parse the signature header
    // Format: ts=timestamp;h1=hash
    const parts = signature.split(";");
    const tsMatch = parts.find((p) => p.startsWith("ts="));
    const h1Match = parts.find((p) => p.startsWith("h1="));

    if (!tsMatch || !h1Match) return false;

    const timestamp = tsMatch.replace("ts=", "");
    const hash = h1Match.replace("h1=", "");

    // Create the signed payload
    const signedPayload = `${timestamp}:${rawBody}`;

    // Calculate expected signature
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(signedPayload)
      .digest("hex");

    return crypto.timingSafeEqual(
      new Uint8Array(Buffer.from(hash)),
      new Uint8Array(Buffer.from(expectedSignature)),
    );
  } catch {
    return false;
  }
}

// Helper to extract plan type from price description or custom data
function extractPlanType(event: PaddleWebhookEvent): string {
  // Check custom data first
  if (event.data.custom_data?.package) {
    return event.data.custom_data.package;
  }
  // Try to infer from price description
  const priceDesc = event.data.items?.[0]?.price?.description?.toLowerCase();
  if (priceDesc?.includes("pro")) return "pro";
  if (priceDesc?.includes("starter")) return "starter";
  return "starter"; // Default
}

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("paddle-signature");

    // Verify webhook signature
    const isValid = verifyPaddleSignature(
      rawBody,
      signature,
      env.PADDLE_WEBHOOK_SECRET,
    );

    if (!isValid) {
      console.error("Invalid Paddle webhook signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event: PaddleWebhookEvent = JSON.parse(rawBody);
    console.log("Paddle webhook event:", event.event_type);

    switch (event.event_type) {
      case "subscription.created":
      case "subscription.activated":
      case "subscription.trialing": {
        const { data } = event;
        const userId = data.custom_data?.userId;
        const planType = extractPlanType(event);

        if (!userId) {
          console.error("No userId in subscription webhook");
          return NextResponse.json({ received: true });
        }

        // Determine status based on event type
        const status =
          event.event_type === "subscription.trialing"
            ? "on_trial"
            : data.status === "active"
            ? "active"
            : data.status || "pending";

        // Create or update subscription
        await db.subscriptions.upsert({
          where: { profileId: userId },
          update: {
            subscriptionId: data.id,
            status: status,
            renewsAt: data.current_billing_period?.ends_at
              ? new Date(data.current_billing_period.ends_at)
              : new Date(),
            endsAt: data.scheduled_change?.effective_at
              ? new Date(data.scheduled_change.effective_at)
              : null,
            updatePaymentUrl: data.management_urls?.update_payment_method || "",
            jsonData: data as object,
            planType: planType,
            pausedAt: null,
          },
          create: {
            profileId: userId,
            subscriptionId: data.id,
            status: status,
            renewsAt: data.current_billing_period?.ends_at
              ? new Date(data.current_billing_period.ends_at)
              : new Date(),
            endsAt: null,
            updatePaymentUrl: data.management_urls?.update_payment_method || "",
            jsonData: data as object,
            planType: planType,
            pausedAt: null,
          },
        });

        console.log(
          `Subscription ${event.event_type} (${status}) for user ${userId}`,
        );
        break;
      }

      case "subscription.updated": {
        const { data } = event;
        const userId = data.custom_data?.userId;
        const planType = extractPlanType(event);

        if (!userId) {
          console.error("No userId in subscription update webhook");
          return NextResponse.json({ received: true });
        }

        await db.subscriptions.update({
          where: { profileId: userId },
          data: {
            status: data.status || "active",
            renewsAt: data.current_billing_period?.ends_at
              ? new Date(data.current_billing_period.ends_at)
              : undefined,
            endsAt: data.scheduled_change?.effective_at
              ? new Date(data.scheduled_change.effective_at)
              : null,
            jsonData: data as object,
            planType: planType,
          },
        });

        console.log(`Subscription updated for user ${userId}`);
        break;
      }

      case "subscription.paused": {
        const { data } = event;
        const userId = data.custom_data?.userId;

        if (!userId) {
          console.error("No userId in subscription pause webhook");
          return NextResponse.json({ received: true });
        }

        await db.subscriptions.update({
          where: { profileId: userId },
          data: {
            status: "paused",
            pausedAt: new Date(),
            jsonData: data as object,
          },
        });

        console.log(`Subscription paused for user ${userId}`);
        break;
      }

      case "subscription.resumed": {
        const { data } = event;
        const userId = data.custom_data?.userId;

        if (!userId) {
          console.error("No userId in subscription resume webhook");
          return NextResponse.json({ received: true });
        }

        await db.subscriptions.update({
          where: { profileId: userId },
          data: {
            status: "active",
            pausedAt: null,
            jsonData: data as object,
          },
        });

        console.log(`Subscription resumed for user ${userId}`);
        break;
      }

      case "subscription.canceled": {
        const { data } = event;
        const userId = data.custom_data?.userId;

        if (!userId) {
          console.error("No userId in subscription cancel webhook");
          return NextResponse.json({ received: true });
        }

        await db.subscriptions.update({
          where: { profileId: userId },
          data: {
            status: "cancelled",
            endsAt: data.scheduled_change?.effective_at
              ? new Date(data.scheduled_change.effective_at)
              : new Date(),
            jsonData: data as object,
          },
        });

        console.log(`Subscription cancelled for user ${userId}`);
        break;
      }

      case "transaction.completed": {
        const { data } = event;
        const userId = data.custom_data?.userId;
        const planType = extractPlanType(event);

        if (!userId) {
          console.error("No userId in transaction webhook");
          return NextResponse.json({ received: true });
        }

        // Get amount from transaction details
        const amount = data.details?.totals?.total
          ? parseInt(data.details.totals.total)
          : data.items?.[0]?.price?.unit_price?.amount
          ? parseInt(data.items[0].price.unit_price.amount)
          : 0;

        const currency =
          data.details?.totals?.currency_code ||
          data.items?.[0]?.price?.unit_price?.currency_code ||
          "USD";

        // Save transaction for billing history
        try {
          await db.transactions.upsert({
            where: { transactionId: data.id },
            update: {
              status: "success",
              amount: amount,
              currency: currency,
              planType: planType,
              billingPeriodStart: data.billing_period?.starts_at
                ? new Date(data.billing_period.starts_at)
                : null,
              billingPeriodEnd: data.billing_period?.ends_at
                ? new Date(data.billing_period.ends_at)
                : null,
            },
            create: {
              profileId: userId,
              transactionId: data.id,
              planType: planType,
              amount: amount,
              currency: currency,
              status: "success",
              invoiceUrl: null, // Invoice URL might come from a separate event
              billingPeriodStart: data.billing_period?.starts_at
                ? new Date(data.billing_period.starts_at)
                : null,
              billingPeriodEnd: data.billing_period?.ends_at
                ? new Date(data.billing_period.ends_at)
                : null,
            },
          });
          console.log(`Transaction saved for user ${userId}`);
        } catch (txError) {
          // Transaction might fail if subscription doesn't exist yet
          console.error("Failed to save transaction:", txError);
        }
        break;
      }

      default:
        console.log("Unhandled webhook event:", event.event_type);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}
