/**
 * Simple test to verify browser opens visibly
 */

import { test, expect } from "@playwright/test";

test("browser visibility test", async ({ page }) => {
  console.log("Opening browser...");

  // This will open Google and wait
  await page.goto("https://google.com");
  console.log("Browser is open! Waiting 10 seconds...");

  // Wait 10 seconds so you can see the browser
  await page.waitForTimeout(10000);

  console.log("Test complete!");
});
