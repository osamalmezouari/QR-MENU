/**
 * E2E Test: Basic Smoke Tests
 * Simple tests that verify core functionality
 */

import { test, expect } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { FeastQRHelpers } from "../utils/ui-helpers";
import { testUser } from "../fixtures/test-data";

const prisma = new PrismaClient();

test.describe("✅ Basic Smoke Tests", () => {
  let helpers: FeastQRHelpers;

  test.afterAll(async () => {
    await prisma.$disconnect();
  });

  test("login works correctly", async ({ page }) => {
    helpers = new FeastQRHelpers(page);

    await helpers.auth.login(testUser);

    // Should be redirected away from login page
    const url = page.url();
    expect(url).not.toContain("/login");
    console.log(`✅ Login successful, current URL: ${url}`);
  });

  test("can navigate to create restaurant page", async ({ page }) => {
    helpers = new FeastQRHelpers(page);

    // Login first
    await helpers.auth.login(testUser);

    // Navigate to create page
    await helpers.restaurant.navigateToCreatePage();

    // Verify we're on the create page
    await expect(page).toHaveURL(/\/menu\/create/);

    // Verify form is present
    await expect(page.locator("form")).toBeVisible();
    console.log("✅ Create restaurant page is accessible");
  });

  test("can fill restaurant basic info form", async ({ page }) => {
    helpers = new FeastQRHelpers(page);

    // Login and navigate
    await helpers.auth.login(testUser);
    await helpers.restaurant.navigateToCreatePage();

    // Fill the form
    await helpers.restaurant.fillBasicInfo({
      name: `Test Restaurant ${Date.now()}`,
      city: "Test City",
      address: "123 Test Street",
      contactPhoneNumber: "+1 (555) 123-4567",
      currencySymbol: "$",
    });

    // Verify form fields are filled
    const nameValue = await page.inputValue('input[name="name"]');
    expect(nameValue).toContain("Test Restaurant");

    console.log("✅ Form filled successfully");
  });

  test("dashboard is accessible after login", async ({ page }) => {
    helpers = new FeastQRHelpers(page);

    await helpers.auth.login(testUser);
    await page.goto("/dashboard");
    await page.waitForLoadState("networkidle");

    // Verify dashboard loaded - the dashboard title is "Restaurants"
    // from translation key dashboard.title = "Restaurants"
    await expect(page.locator("text=Restaurants").first()).toBeVisible();
    console.log("✅ Dashboard is accessible");
  });
});
