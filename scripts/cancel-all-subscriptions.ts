/**
 * Script to cancel all subscriptions in Paddle Sandbox
 * Run with: npx tsx scripts/cancel-all-subscriptions.ts
 */

import { config } from "dotenv";
import { Environment, Paddle } from "@paddle/paddle-node-sdk";

// Load .env file
config();

const apiKey = process.env.PADDLE_API_KEY?.trim();

if (!apiKey) {
  console.error("PADDLE_API_KEY not found in environment");
  process.exit(1);
}

const paddle = new Paddle(apiKey, {
  environment: Environment.sandbox,
});

async function cancelAllSubscriptions() {
  console.log("Fetching all subscriptions...");

  const subscriptionCollection = paddle.subscriptions.list();
  let cancelledCount = 0;
  let skippedCount = 0;

  try {
    for await (const subscription of subscriptionCollection) {
      if (subscription.status === "canceled") {
        console.log(`Skipping ${subscription.id} - already canceled`);
        skippedCount++;
        continue;
      }

      console.log(
        `Canceling subscription ${subscription.id} (status: ${subscription.status})...`,
      );

      try {
        await paddle.subscriptions.cancel(subscription.id, {
          effectiveFrom: "immediately",
        });
        console.log(`✅ Canceled ${subscription.id}`);
        cancelledCount++;
      } catch (error) {
        console.error(`❌ Failed to cancel ${subscription.id}:`, error);
      }
    }

    console.log(
      `\nDone! Canceled: ${cancelledCount}, Skipped: ${skippedCount}`,
    );
  } catch (error) {
    console.error("Error fetching subscriptions:", error);
  }
}

cancelAllSubscriptions();
