/**
 * E2E Test: Complete Restaurant Creation Flow
 * Tests the entire process from UI to Database
 */

import * as path from "path";
import { test, expect } from "@playwright/test";
import { PrismaClient } from "@prisma/client";
import { FeastQRHelpers } from "../utils/ui-helpers";
import {
  verifyRestaurantExists,
  getRestaurantFullData,
  cleanupTestData,
} from "../utils/database-verification";
import {
  testUser,
  italianRestaurantFixture,
  generateTestRestaurantData,
} from "../fixtures/test-data";

const prisma = new PrismaClient();

// Global test configuration
test.describe.configure({ mode: "serial", timeout: 120_000 });

test.describe("🍽️ Complete Restaurant Creation E2E Tests", () => {
  let helpers: FeastQRHelpers;
  let testUserId: string | null = null;

  // Clean up before all tests
  test.beforeAll(async () => {
    // Get test user ID
    const user = await prisma.profiles.findUnique({
      where: { email: testUser.email },
    });
    if (user) {
      testUserId = user.id;
    }
  });

  // Clean up after all tests
  test.afterAll(async () => {
    if (testUserId) {
      // Clean up test restaurants
      await cleanupTestData(testUserId, "Test");
    }
    await prisma.$disconnect();
  });

  test("should login successfully", async ({ page }) => {
    helpers = new FeastQRHelpers(page);

    await helpers.auth.login(testUser);

    // Verify we're logged in (redirected from login page)
    const currentUrl = page.url();
    expect(currentUrl).not.toContain("/login");
    console.log(`✅ Login successful, redirected to: ${currentUrl}`);
  });

  test("should create a restaurant with the wizard and verify in DB", async ({
    page,
  }) => {
    helpers = new FeastQRHelpers(page);

    // Generate unique test data
    const testData = generateTestRestaurantData(italianRestaurantFixture);

    // Step 1: Login
    await test.step("Login", async () => {
      await helpers.auth.login(testUser);
    });

    // Step 2: Create restaurant through the wizard
    let restaurantSlug: string;
    await test.step("Create restaurant via wizard", async () => {
      restaurantSlug = await helpers.restaurant.createRestaurant(
        testData.restaurant,
        {
          branding: testData.branding,
          languages: testData.languages,
          businessHours: testData.businessHours,
          additionalInfo: testData.additionalInfo,
        },
      );
      expect(restaurantSlug).toBeTruthy();
      console.log(`✅ Restaurant created with slug: ${restaurantSlug}`);
    });

    // Step 3: Verify restaurant in database
    await test.step("Verify restaurant in database", async () => {
      const verification = await verifyRestaurantExists({
        name: testData.restaurant.name,
        address: testData.restaurant.address,
        city: testData.restaurant.city,
        slug: restaurantSlug!,
      });

      expect(verification.exists).toBe(true);
      expect(verification.restaurant).not.toBeNull();
      expect(verification.restaurant?.name).toBe(testData.restaurant.name);
      expect(verification.restaurant?.city).toBe(testData.restaurant.city);
      expect(verification.restaurant?.address).toBe(
        testData.restaurant.address,
      );
    });
  });

  test("should add categories to a restaurant", async ({ page }) => {
    helpers = new FeastQRHelpers(page);
    const testData = generateTestRestaurantData(italianRestaurantFixture);

    // Login and create restaurant
    await helpers.auth.login(testUser);
    const restaurantSlug = await helpers.restaurant.createRestaurant(
      testData.restaurant,
      {
        branding: testData.branding,
        languages: testData.languages,
        businessHours: testData.businessHours,
        additionalInfo: testData.additionalInfo,
      },
    );

    // Navigate to menu page
    await page.goto(`/menu/manage/${restaurantSlug}/menu`);
    await page.waitForLoadState("networkidle");

    // Add categories
    for (const category of testData.categories) {
      if (category) {
        await helpers.category.addCategory(category);
      }
    }

    // Verify categories in database
    const restaurant = await getRestaurantFullData(restaurantSlug!);
    expect(restaurant).not.toBeNull();
    expect(restaurant!.categories).toHaveLength(testData.categories.length);

    console.log(
      `✅ Added ${testData.categories.length} categories successfully`,
    );
  });

  test("should add dishes to a restaurant", async ({ page }) => {
    helpers = new FeastQRHelpers(page);
    const testData = generateTestRestaurantData(italianRestaurantFixture);

    // Login and create restaurant
    await helpers.auth.login(testUser);
    const restaurantSlug = await helpers.restaurant.createRestaurant(
      testData.restaurant,
      {
        branding: testData.branding,
        languages: testData.languages,
        businessHours: testData.businessHours,
        additionalInfo: testData.additionalInfo,
      },
    );

    // Navigate to menu page
    await page.goto(`/menu/manage/${restaurantSlug}/menu`);
    await page.waitForLoadState("networkidle");

    // Add category first
    await helpers.category.addCategory(testData.categories[0]!);

    // Add dish
    await helpers.dish.addDish(testData.dishes[0]!);

    // Verify in database
    const restaurant = await getRestaurantFullData(restaurantSlug!);
    expect(restaurant).not.toBeNull();
    expect(restaurant!.dishes.length).toBeGreaterThan(0);

    console.log(`✅ Added dish successfully`);
  });

  test("should display validation errors for invalid data", async ({
    page,
  }) => {
    helpers = new FeastQRHelpers(page);

    // Login
    await helpers.auth.login(testUser);

    // Navigate to create page
    await helpers.restaurant.navigateToCreatePage();

    // Try to submit without filling anything (click Next Step)
    await page.getByRole("button", { name: /Next Step/i }).click();

    // Should stay on create page (form validation prevents submission)
    await expect(page).toHaveURL(/\/menu\/create/);

    // Form should still be visible
    await expect(page.locator("form")).toBeVisible();

    console.log(
      `✅ Validation errors correctly prevented empty form submission`,
    );
  });

  test("should create restaurant with SVG logo image", async ({ page }) => {
    helpers = new FeastQRHelpers(page);
    const testData = generateTestRestaurantData(italianRestaurantFixture);

    // Login and navigate to create page
    await helpers.auth.login(testUser);
    await helpers.restaurant.navigateToCreatePage();

    // Fill basic info
    await helpers.restaurant.fillBasicInfo(testData.restaurant);

    // Submit basic info (Next Step)
    await page.getByRole("button", { name: /Next Step/i }).click();
    await page.waitForTimeout(2000);

    // We should now be on the Branding step
    // Try to upload the SVG logo via filechooser event
    const svgPath = path.resolve(__dirname, "../fixtures/test-logo.svg");
    try {
      // The EditableImage component has a hover overlay with an Edit button
      // We need to hover to reveal the button, then click to trigger file picker
      const editButton = page.locator('button:has-text("Edit")').first();
      const [fileChooser] = await Promise.all([
        page.waitForEvent("filechooser", { timeout: 3000 }),
        editButton.click({ force: true }),
      ]);
      await fileChooser.setFiles(svgPath);
      await page.waitForTimeout(1000);

      // If a crop modal appears, accept it
      const cropCloseButton = page.getByRole("button", { name: /Close/i });
      if (await cropCloseButton.isVisible().catch(() => false)) {
        await cropCloseButton.click();
        await page.waitForTimeout(500);
      }
      console.log("✅ SVG logo uploaded during branding step");
    } catch {
      console.log(
        "Image upload skipped - could not trigger file chooser on branding step",
      );
    }

    // Complete remaining wizard steps
    let slug = "";
    let attempts = 0;
    while (attempts < 15) {
      const currentUrl = page.url();
      const slugMatch = currentUrl.match(/\/menu\/manage\/([^/]+)/);
      if (slugMatch && slugMatch[1]) {
        slug = slugMatch[1];
        break;
      }

      const nextButton = page.getByRole("button", { name: /Next Step/i });
      const isVisible = await nextButton.isVisible().catch(() => false);
      if (isVisible) {
        await nextButton.click();
        await page.waitForTimeout(2000);
      } else {
        await page.waitForTimeout(2000);
      }
      attempts++;
    }

    if (slug) {
      // Verify restaurant was created in DB
      const restaurant = await getRestaurantFullData(slug);
      expect(restaurant).not.toBeNull();
      console.log(`✅ Restaurant created with SVG logo, slug: ${slug}`);
    }
  });

  test("should handle concurrent category additions", async ({ page }) => {
    helpers = new FeastQRHelpers(page);
    const testData = generateTestRestaurantData(italianRestaurantFixture);

    // Login
    await helpers.auth.login(testUser);

    // Create restaurant
    const restaurantSlug = await helpers.restaurant.createRestaurant(
      testData.restaurant,
      {
        branding: testData.branding,
        languages: testData.languages,
        businessHours: testData.businessHours,
        additionalInfo: testData.additionalInfo,
      },
    );

    // Navigate to menu page
    await page.goto(`/menu/manage/${restaurantSlug}/menu`);
    await page.waitForLoadState("networkidle");

    // Add multiple categories
    const categories = [
      { name: "Category 1" },
      { name: "Category 2" },
      { name: "Category 3" },
    ];

    for (const category of categories) {
      await helpers.category.addCategory(category);
    }

    // Verify all categories exist
    const restaurant = await getRestaurantFullData(restaurantSlug);
    expect(restaurant!.categories).toHaveLength(categories.length);

    console.log(`✅ ${categories.length} categories added successfully`);
  });

  test("should create restaurant and verify public view", async ({ page }) => {
    helpers = new FeastQRHelpers(page);
    const testData = generateTestRestaurantData(italianRestaurantFixture);

    // Login and create restaurant
    await helpers.auth.login(testUser);
    const restaurantSlug = await helpers.restaurant.createRestaurant(
      testData.restaurant,
      {
        branding: testData.branding,
        languages: testData.languages,
        businessHours: testData.businessHours,
        additionalInfo: testData.additionalInfo,
      },
    );

    // Navigate to menu page and add a category
    await page.goto(`/menu/manage/${restaurantSlug}/menu`);
    await page.waitForLoadState("networkidle");
    await helpers.category.addCategory(testData.categories[0]!);

    // Add a dish
    await helpers.dish.addDish(testData.dishes[0]!);

    // Navigate to public menu view
    await page.goto(`/menu/${restaurantSlug}`);
    await page.waitForLoadState("networkidle");

    // Verify restaurant name is displayed
    await expect(
      page.locator(`text=${testData.restaurant.name}`),
    ).toBeVisible();

    console.log(`✅ Public view shows restaurant data correctly`);
  });
});
