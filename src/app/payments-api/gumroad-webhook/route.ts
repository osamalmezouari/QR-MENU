import { type NextRequest } from "next/server";
import { supabase } from "~/server/supabase/supabaseClient";

export type SubscriptionStatus = "active" | "cancelled" | "ended";

const isError = (error: unknown): error is Error => {
  return error instanceof Error;
};

export const runtime = "nodejs";

// Gumroad webhook events: sale, cancellation, subscription_ended
// Payload is x-www-form-urlencoded

interface GumroadWebhookPayload {
  seller_id: string;
  product_id: string;
  product_name: string;
  permalink: string;
  product_permalink: string;
  short_product_id: string;
  email: string;
  price: string;
  gumroad_fee: string;
  currency: string;
  quantity: string;
  discover_fee_charged: string;
  can_contact: string;
  referrer: string;
  card: { visual: string; type: string };
  order_number: string;
  sale_id: string;
  sale_timestamp: string;
  purchaser_id: string;
  subscription_id?: string;
  variants?: string;
  license_key?: string;
  ip_country?: string;
  recurrence?: string;
  is_gift_receiver_purchase?: string;
  refunded?: string;
  resource_name?: string;
  disputed?: string;
  dispute_won?: string;
  // Custom fields we pass in the URL
  userId?: string;
  // For subscription events
  cancelled?: string;
  ended?: string;
  cancelled_at?: string;
  ended_at?: string;
}

export const POST = async (request: NextRequest) => {
  try {
    const formData = await request.formData();
    
    // Convert FormData to object
    const payload: GumroadWebhookPayload = {} as GumroadWebhookPayload;
    formData.forEach((value, key) => {
      // Handle custom fields format: custom_fields[userId]
      if (key.startsWith("custom_fields[") && key.endsWith("]")) {
        const fieldName = key.slice(14, -1);
        if (fieldName === "userId") {
          payload.userId = value as string;
        }
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (payload as any)[key] = value;
      }
    });

    // Also check URL params for userId (we pass it in checkout URL)
    const url = new URL(request.url);
    const urlUserId = url.searchParams.get("userId");
    if (urlUserId && !payload.userId) {
      payload.userId = urlUserId;
    }

    const userId = payload.userId;
    const subscriptionId = payload.subscription_id || payload.sale_id;
    const email = payload.email;
    const resourceName = payload.resource_name;

    if (!userId) {
      console.error("No userId found in webhook payload");
      return new Response("Missing userId", { status: 400 });
    }

    if (!subscriptionId) {
      console.error("No subscription_id or sale_id found in webhook payload");
      return new Response("Missing subscription identifier", { status: 400 });
    }

    // Determine subscription status
    let status: SubscriptionStatus = "active";
    if (payload.cancelled === "true" || resourceName === "cancellation") {
      status = "cancelled";
    }
    if (payload.ended === "true" || resourceName === "subscription_ended") {
      status = "ended";
    }
    if (payload.refunded === "true") {
      status = "ended";
    }

    // Calculate renewal date (Gumroad subscriptions are monthly by default)
    const recurrence = payload.recurrence || "monthly";
    const now = new Date();
    let renewsAt: Date;
    
    if (recurrence === "yearly") {
      renewsAt = new Date(now.setFullYear(now.getFullYear() + 1));
    } else {
      renewsAt = new Date(now.setMonth(now.getMonth() + 1));
    }

    // Determine ends_at if subscription is cancelled/ended
    let endsAt: string | null = null;
    if (status === "cancelled" && payload.cancelled_at) {
      endsAt = payload.cancelled_at;
    } else if (status === "ended" && payload.ended_at) {
      endsAt = payload.ended_at;
    } else if (status === "ended" || status === "cancelled") {
      endsAt = new Date().toISOString();
    }

    // Upsert subscription data
    const { error } = await supabase()
      .from("subscriptions")
      .upsert({
        profile_id: userId,
        gumroad_subscription_id: subscriptionId,
        status: status,
        renews_at: renewsAt.toISOString(),
        ends_at: endsAt,
        update_payment_url: "https://gumroad.com/library",
        json_data: JSON.stringify(payload, null, 2),
      });

    if (error) {
      console.error("Database error:", JSON.stringify(error));
      return new Response(`Database error: ${error.message}`, { status: 500 });
    }

    console.log("Gumroad webhook processed successfully:", {
      userId,
      subscriptionId,
      status,
      email,
    });

    return new Response("OK", { status: 200 });
  } catch (error: unknown) {
    console.error("Webhook error:", JSON.stringify(error));
    if (isError(error)) {
      return new Response(`Webhook error: ${error.message}`, {
        status: 400,
      });
    }

    return new Response("Webhook error", {
      status: 400,
    });
  }
};
