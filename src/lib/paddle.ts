import { Environment, Paddle } from "@paddle/paddle-node-sdk";
import { env } from "~/env.mjs";

/**
 * Paddle SDK client for server-side API calls
 * Uses singleton pattern to ensure single instance
 *
 * REQUIRED API KEY PERMISSIONS:
 * - customer.read: To list customers by email
 * - subscription.read: To list subscriptions for a customer
 *
 * Generate a new API key at: Paddle Dashboard → Developer Tools → Authentication
 */
const globalForPaddle = globalThis as unknown as {
  paddle: Paddle | undefined;
};

// Trim the API key to remove any trailing whitespace from .env
const apiKey = env.PADDLE_API_KEY.trim();
const paddleEnv =
  process.env.NEXT_PUBLIC_PADDLE_ENV === "production"
    ? Environment.production
    : Environment.sandbox;

// Debug logging
console.log(
  "[Paddle Init] Environment:",
  paddleEnv === Environment.sandbox ? "sandbox" : "production",
);
console.log("[Paddle Init] API Key prefix:", apiKey.substring(0, 30) + "...");

export const paddle =
  globalForPaddle.paddle ??
  new Paddle(apiKey, {
    environment: paddleEnv,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPaddle.paddle = paddle;
}
