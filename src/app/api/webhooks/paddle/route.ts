import { NextRequest, NextResponse } from "next/server";
import { db } from "~/server/db";
import { env } from "~/env.mjs";
import crypto from "crypto";

/**
 * Paddle Webhook Handler
 *
 * Handles subscription lifecycle events:
 * - subscription.canceled: When subscription period ends, unpublish user's menus
 *
 * Webhook URL to configure in Paddle Dashboard:
 * https://your-domain.com/api/webhooks/paddle
 */

interface PaddleWebhookEvent {
  event_type: string;
  data: {
    id: string;
    status: string;
    customer_id: string;
    custom_data?: {
      user_id?: string;
      email?: string;
    };
  };
}

interface PaddleCustomer {
  id: string;
  email: string;
}

/**
 * Verify Paddle webhook signature
 */
function verifySignature(
  payload: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature) return false;

  try {
    // Paddle uses ts;h1 format: ts=timestamp;h1=hash
    const parts = signature.split(";");
    const tsMatch = parts.find((p) => p.startsWith("ts="));
    const h1Match = parts.find((p) => p.startsWith("h1="));

    if (!tsMatch || !h1Match) return false;

    const ts = tsMatch.replace("ts=", "");
    const h1 = h1Match.replace("h1=", "");

    // Create signed payload
    const signedPayload = `${ts}:${payload}`;
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(signedPayload)
      .digest("hex");

    return h1 === expectedSignature;
  } catch (error) {
    console.error("[Paddle Webhook] Signature verification error:", error);
    return false;
  }
}

/**
 * Handle subscription.canceled event
 * Unpublish all menus for the user whose subscription ended
 */
async function handleSubscriptionCanceled(
  customerEmail: string,
): Promise<void> {
  console.log(
    "[Paddle Webhook] Processing subscription cancellation for:",
    customerEmail,
  );

  // Find user by email
  const profile = await db.profiles.findUnique({
    where: { email: customerEmail },
    select: { id: true },
  });

  if (!profile) {
    console.log("[Paddle Webhook] No user found for email:", customerEmail);
    return;
  }

  // Unpublish all menus for this user
  const result = await db.menus.updateMany({
    where: {
      userId: profile.id,
      isPublished: true,
    },
    data: {
      isPublished: false,
    },
  });

  console.log(
    `[Paddle Webhook] Unpublished ${result.count} menu(s) for user ${profile.id}`,
  );
}

/**
 * Fetch customer email from Paddle API
 */
async function getCustomerEmail(customerId: string): Promise<string | null> {
  try {
    const response = await fetch(
      `https://sandbox-api.paddle.com/customers/${customerId}`,
      {
        headers: {
          Authorization: `Bearer ${env.PADDLE_API_KEY}`,
        },
      },
    );

    if (!response.ok) {
      console.error(
        "[Paddle Webhook] Failed to fetch customer:",
        response.status,
      );
      return null;
    }

    const data = (await response.json()) as { data: PaddleCustomer };
    return data.data.email;
  } catch (error) {
    console.error("[Paddle Webhook] Error fetching customer:", error);
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const signature = req.headers.get("paddle-signature");

    // Verify webhook signature
    if (!verifySignature(body, signature, env.PADDLE_WEBHOOK_SECRET)) {
      console.error("[Paddle Webhook] Invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = JSON.parse(body) as PaddleWebhookEvent;
    console.log("[Paddle Webhook] Received event:", event.event_type);

    // Handle subscription.canceled event
    if (event.event_type === "subscription.canceled") {
      // Get customer email from Paddle API
      const customerEmail = await getCustomerEmail(event.data.customer_id);

      if (customerEmail) {
        await handleSubscriptionCanceled(customerEmail);
      } else {
        console.error(
          "[Paddle Webhook] Could not find customer email for:",
          event.data.customer_id,
        );
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Paddle Webhook] Error processing webhook:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}
