/**
 * Debug Test - Check if app is accessible and user exists
 * Run this first to troubleshoot setup issues
 */

import { test, expect } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { testUser } from "../fixtures/test-data";

const prisma = new PrismaClient();

test.describe("🔧 Debug & Setup Verification", () => {
  test("check database connection and user", async () => {
    console.log("\n🔍 Checking database...");

    try {
      const user = await prisma.profiles.findUnique({
        where: { email: testUser.email },
      });

      if (user) {
        console.log(`✅ User found: ${user.email}`);
        console.log(`   User ID: ${user.id}`);
        expect(user).toBeTruthy();
      } else {
        console.error(`❌ User NOT found: ${testUser.email}`);
        console.log("\n⚠️  Please create this user in your Supabase database:");
        console.log(`   Email: ${testUser.email}`);
        console.log(`   Password: ${testUser.password}`);
        throw new Error(
          `Test user ${testUser.email} does not exist in database`,
        );
      }
    } finally {
      await prisma.$disconnect();
    }
  });

  test("check if app is running", async ({ page }) => {
    console.log("\n🔍 Checking if app is accessible...");

    try {
      await page.goto("/", { timeout: 5000 });
      console.log("✅ App is running and accessible");

      // Take a screenshot of homepage
      await page.screenshot({ path: "test-results/debug-homepage.png" });
      console.log("📸 Screenshot saved: test-results/debug-homepage.png");
    } catch (error) {
      console.error("❌ App is not accessible at http://localhost:3000");
      console.log("\n⚠️  Please make sure your app is running:");
      console.log("   npm run dev");
      throw error;
    }
  });

  test("check login page structure", async ({ page }) => {
    console.log("\n🔍 Checking login page...");

    await page.goto("/login");
    await page.waitForLoadState("networkidle");

    // Take screenshot
    await page.screenshot({ path: "test-results/debug-login-page.png" });
    console.log("📸 Screenshot saved: test-results/debug-login-page.png");

    // Check for email input
    const emailInput = page
      .locator(
        'input[type="email"], input[name="email"], input[placeholder*="mail" i]',
      )
      .first();
    const emailCount = await emailInput.count();

    // Check for password input
    const passwordInput = page
      .locator('input[type="password"], input[name="password"]')
      .first();
    const passwordCount = await passwordInput.count();

    // Check for submit button
    const submitButton = page
      .locator(
        'button[type="submit"], button:has-text("Login"), button:has-text("Sign in")',
      )
      .first();
    const buttonCount = await submitButton.count();

    console.log("\n📋 Login page elements found:");
    console.log(`   Email input: ${emailCount > 0 ? "✅" : "❌"}`);
    console.log(`   Password input: ${passwordCount > 0 ? "✅" : "❌"}`);
    console.log(`   Submit button: ${buttonCount > 0 ? "✅" : "❌"}`);

    if (emailCount === 0 || passwordCount === 0 || buttonCount === 0) {
      console.log(
        "\n⚠️  Some login elements not found. Check the screenshots above.",
      );
      console.log("   The selectors in ui-helpers.ts may need to be updated.");
    }

    expect(emailCount).toBeGreaterThan(0);
    expect(passwordCount).toBeGreaterThan(0);
  });

  test("attempt login with test user", async ({ page }) => {
    console.log("\n🔍 Attempting to login...");

    await page.goto("/login");

    // Try to find and fill email
    const emailSelectors = [
      'input[type="email"]',
      'input[name="email"]',
      'input[placeholder*="mail" i]',
      "input#email",
    ];

    let emailFilled = false;
    for (const selector of emailSelectors) {
      try {
        await page.fill(selector, testUser.email, { timeout: 2000 });
        console.log(`✅ Email filled using selector: ${selector}`);
        emailFilled = true;
        break;
      } catch {
        continue;
      }
    }

    if (!emailFilled) {
      throw new Error("Could not find email input field");
    }

    // Try to find and fill password
    const passwordSelectors = [
      'input[type="password"]',
      'input[name="password"]',
      "input#password",
    ];

    let passwordFilled = false;
    for (const selector of passwordSelectors) {
      try {
        await page.fill(selector, testUser.password, { timeout: 2000 });
        console.log(`✅ Password filled using selector: ${selector}`);
        passwordFilled = true;
        break;
      } catch {
        continue;
      }
    }

    if (!passwordFilled) {
      throw new Error("Could not find password input field");
    }

    // Take screenshot before submit
    await page.screenshot({ path: "test-results/debug-login-filled.png" });
    console.log("📸 Screenshot saved: test-results/debug-login-filled.png");

    // Try to submit
    const buttonSelectors = [
      'button[type="submit"]',
      'button:has-text("Login")',
      'button:has-text("Sign in")',
      'button:has-text("Log in")',
    ];

    let submitted = false;
    for (const selector of buttonSelectors) {
      try {
        await page.click(selector, { timeout: 2000 });
        console.log(`✅ Form submitted using selector: ${selector}`);
        submitted = true;
        break;
      } catch {
        continue;
      }
    }

    if (!submitted) {
      throw new Error("Could not find submit button");
    }

    // Wait a bit for response
    await page.waitForTimeout(3000);

    // Take screenshot after submit
    await page.screenshot({
      path: "test-results/debug-login-after-submit.png",
    });
    console.log(
      "📸 Screenshot saved: test-results/debug-login-after-submit.png",
    );

    // Check current URL
    const currentUrl = page.url();
    console.log(`\n📍 Current URL: ${currentUrl}`);

    if (currentUrl.includes("/dashboard")) {
      console.log("✅ Login successful! Redirected to dashboard.");
    } else if (currentUrl.includes("/login")) {
      console.log("❌ Login failed. Still on login page.");
      console.log("   Possible reasons:");
      console.log("   - User doesn't exist");
      console.log("   - Wrong password");
      console.log("   - Supabase auth not configured");
    } else {
      console.log(`⚠️  Unexpected redirect to: ${currentUrl}`);
    }
  });
});
