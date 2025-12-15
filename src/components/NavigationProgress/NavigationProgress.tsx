"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export const NavigationProgress = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isNavigating, setIsNavigating] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<NodeJS.Timeout | null>(null);
  const previousPathRef = useRef(pathname);

  const startProgress = useCallback(() => {
    setIsNavigating(true);
    setProgress(0);

    // Increment progress in steps
    let currentProgress = 0;
    progressRef.current = setInterval(() => {
      currentProgress += Math.random() * 15;
      if (currentProgress >= 90) {
        currentProgress = 90; // Cap at 90% until navigation completes
        if (progressRef.current) {
          clearInterval(progressRef.current);
        }
      }
      setProgress(currentProgress);
    }, 100);
  }, []);

  const completeProgress = useCallback(() => {
    if (progressRef.current) {
      clearInterval(progressRef.current);
    }
    setProgress(100);
    
    // Hide the bar after completion animation
    setTimeout(() => {
      setIsNavigating(false);
      setProgress(0);
    }, 300);
  }, []);

  useEffect(() => {
    // Detect route change
    const currentPath = `${pathname}?${searchParams?.toString() || ""}`;
    const previousPath = `${previousPathRef.current}?${searchParams?.toString() || ""}`;
    
    if (pathname !== previousPathRef.current) {
      startProgress();
      // Complete after a short delay (simulating navigation)
      setTimeout(completeProgress, 400);
    }
    
    previousPathRef.current = pathname;

    return () => {
      if (progressRef.current) {
        clearInterval(progressRef.current);
      }
    };
  }, [pathname, searchParams, startProgress, completeProgress]);

  // Intercept link clicks within the dashboard
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      
      if (anchor && anchor.href) {
        const url = new URL(anchor.href, window.location.origin);
        // Only trigger for internal navigation within the dashboard
        if (url.origin === window.location.origin && url.pathname !== pathname) {
          startProgress();
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [pathname, startProgress]);

  if (!isNavigating && progress === 0) return null;

  return (
    <div className="fixed left-0 right-0 top-0 z-[9999] h-[3px]">
      <div
        className="h-full bg-gradient-to-r from-primary via-primary/80 to-primary transition-all duration-200 ease-out"
        style={{
          width: `${progress}%`,
          boxShadow: "0 0 10px var(--primary), 0 0 5px var(--primary)",
        }}
      />
    </div>
  );
};
