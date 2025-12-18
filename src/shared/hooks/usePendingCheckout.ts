"use client";

import { useEffect, useRef, useState } from "react";
import {
  openPaddleCheckout,
  getPaddlePriceId,
} from "~/providers/PaddleProvider";
import { useUser } from "~/providers/AuthProvider/AuthProvider";

/**
 * Hook to handle pending checkout after login.
 * Checks sessionStorage for a pending checkout and initiates it automatically.
 */
export function usePendingCheckout() {
  const hasChecked = useRef(false);
  const { user } = useUser();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Only run once and after user is loaded
    if (hasChecked.current || !user) return;
    hasChecked.current = true;

    const pendingPackage = sessionStorage.getItem("pendingCheckout");

    if (
      pendingPackage &&
      (pendingPackage === "starter" || pendingPackage === "pro")
    ) {
      // Clear the pending checkout first
      sessionStorage.removeItem("pendingCheckout");

      setIsLoading(true);
      try {
        // Open Paddle.js overlay checkout
        openPaddleCheckout({
          priceId: getPaddlePriceId(pendingPackage),
          userId: user.id,
          userEmail: user.email || undefined,
          successUrl: `${window.location.origin}/dashboard`,
        });
      } catch (error) {
        console.error("Failed to create pending checkout:", error);
      } finally {
        setIsLoading(false);
      }
    }
  }, [user]);

  return { isLoading };
}
