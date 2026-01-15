"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

// Paddle types
declare global {
  interface Window {
    Paddle?: {
      Environment: {
        set: (env: "sandbox" | "production") => void;
      };
      Initialize: (options: { token: string }) => void;
      Checkout: {
        open: (options: {
          items: Array<{ priceId: string; quantity: number }>;
          customData?: Record<string, string>;
          customer?: { email?: string };
          settings?: {
            displayMode?: "overlay" | "inline";
            theme?: "light" | "dark";
            successUrl?: string;
            locale?: string;
          };
        }) => void;
      };
    };
  }
}

interface PaddleProviderProps {
  children: React.ReactNode;
}

export function PaddleProvider({ children }: PaddleProviderProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded && window.Paddle) {
      // Set environment
      const env =
        process.env.NEXT_PUBLIC_PADDLE_ENV === "production"
          ? "production"
          : "sandbox";
      window.Paddle.Environment.set(env);

      // Initialize with client token
      window.Paddle.Initialize({
        token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN || "",
      });

      console.log("Paddle.js initialized in", env, "mode");
    }
  }, [isLoaded]);

  return (
    <>
      <Script
        src="https://cdn.paddle.com/paddle/v2/paddle.js"
        strategy="afterInteractive"
        onLoad={() => setIsLoaded(true)}
      />
      {children}
    </>
  );
}

// Helper function to open Paddle checkout
export function openPaddleCheckout(options: {
  priceId: string;
  userId: string;
  userEmail?: string;
  successUrl?: string;
}) {
  if (!window.Paddle) {
    console.error("Paddle.js not loaded");
    return;
  }

  window.Paddle.Checkout.open({
    items: [{ priceId: options.priceId, quantity: 1 }],
    customData: {
      userId: options.userId,
    },
    customer: options.userEmail ? { email: options.userEmail } : undefined,
    settings: {
      displayMode: "overlay",
      theme: "light",
      successUrl:
        options.successUrl || `${window.location.origin}/payment-success`,
    },
  });
}

// Get price ID for package type and billing period
export function getPaddlePriceId(
  packageType: "starter" | "pro",
  billingPeriod: "monthly" | "yearly" = "yearly",
): string {
  if (billingPeriod === "monthly") {
    if (packageType === "starter") {
      return process.env.NEXT_PUBLIC_PADDLE_STARTER_MONTHLY_PRICE_ID || "";
    }
    return process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID || "";
  }

  // Yearly (default)
  if (packageType === "starter") {
    return process.env.NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID || "";
  }
  return process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID || "";
}
