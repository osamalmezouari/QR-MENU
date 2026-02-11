/**
 * SUPER SIMPLE TEST - No dependencies
 * This test should run immediately
 */

import { test, expect } from "@playwright/test";

test("immediate browser test", async ({ page }) => {
  console.log("Starting...");

  await page.goto("https://example.com");

  console.log("Page loaded!");
  console.log("Title:", await page.title());

  // Keep browser open for 10 seconds
  await page.waitForTimeout(10000);

  console.log("Done!");
});
