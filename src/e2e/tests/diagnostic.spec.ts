/**
 * Diagnostic test - checks if Playwright is working
 */

import { test, expect } from "@playwright/test";

test.describe("🔧 Diagnostic Tests", () => {
  test("browser opens and navigates", async ({ page }) => {
    console.log("\n🚀 Starting browser test...");
    console.log("Opening browser window...");

    await page.goto("http://localhost:3000");
    console.log("✅ Navigated to localhost:3000");

    const title = await page.title();
    console.log(`Page title: ${title}`);

    // Wait 5 seconds so you can see it
    console.log("Waiting 5 seconds...");
    await page.waitForTimeout(5000);

    console.log("✅ Test complete!");
  });

  test("simple check", async () => {
    console.log("\n✅ This test ran successfully");
    expect(true).toBe(true);
  });
});
