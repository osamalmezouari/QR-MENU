/**
 * UI Automation Helpers for E2E Tests
 * Simplifies interactions with the FeastQR UI
 *
 * IMPORTANT: These helpers match the ACTUAL UI of the FeastQR app:
 * - Restaurant creation uses a 5-step wizard (BasicInfo, Branding, Languages, Hours, Additional)
 * - Category forms use translatedCategoriesData[index].name with language tabs
 * - Dish forms use translatedDishData[index].name/description with language tabs
 * - Category selection in dish form uses react-select
 * - Ingredients use CreatableSelect from react-select
 */

import { Page, expect } from "@playwright/test";
import * as path from "path";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RestaurantFormData {
  name: string;
  city: string;
  address: string;
  contactPhoneNumber?: string;
  currencySymbol?: string;
}

export interface CategoryFormData {
  name: string;
  languageCode?: string;
}

export interface DishFormData {
  name: string;
  description?: string;
  price: number;
  categoryName: string;
  ingredients?: string[];
  calories?: number;
  protein?: number;
  fats?: number;
  carbohydrates?: number;
  languageCode?: string;
  imagePath?: string;
}

export interface BusinessHoursData {
  dayOfWeek: number;
  openTime?: string;
  closeTime?: string;
  isClosed: boolean;
}

export interface BrandingData {
  logoPath?: string;
  coverPath?: string;
}

export interface AdditionalInfoData {
  deliveryPrice?: number;
  facebookUrl?: string;
  instagramUrl?: string;
  googleReviewUrl?: string;
}

export interface WizardStepData {
  branding?: BrandingData;
  languages?: string[]; // language names to search, e.g. ["English"]
  businessHours?: BusinessHoursData[];
  additionalInfo?: AdditionalInfoData;
}

/**
 * Authentication helpers
 */
export class AuthHelpers {
  constructor(private page: Page) {}

  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<void> {
    await this.page.goto("/login");

    // Wait for page to load
    await this.page.waitForLoadState("networkidle");

    // Fill email using label text
    await this.page.getByLabel("Email").fill(credentials.email);

    // Fill password using label text
    await this.page.getByLabel("Password").fill(credentials.password);

    // Click the Log in button
    await this.page.getByRole("button", { name: "Log in" }).click();

    // Wait for navigation away from login page (app redirects to homepage "/" after login)
    await this.page.waitForURL((url) => !url.pathname.includes("/login"), {
      timeout: 15000,
    });

    // Verify we're logged in by checking we're not on login page
    const currentUrl = this.page.url();
    if (currentUrl.includes("/login")) {
      throw new Error("Login failed - still on login page");
    }
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    await this.page.click(
      '[data-testid="logout-button"], button:has-text("Logout")',
    );
    await this.page.waitForURL("/login");
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated(): Promise<boolean> {
    const currentUrl = this.page.url();
    return !currentUrl.includes("/login");
  }
}

/**
 * Restaurant creation helpers
 * Matches the 5-step wizard: BasicInfo -> Branding -> Languages -> Hours -> Additional
 */
export class RestaurantHelpers {
  constructor(private page: Page) {}

  /**
   * Navigate to create restaurant page
   */
  async navigateToCreatePage(): Promise<void> {
    await this.page.goto("/menu/create");
    await this.page.waitForSelector("form", { timeout: 10000 });
  }

  /**
   * Fill the BasicInfo step form fields
   * The form uses FormInput with labels from translations:
   * - "Restaurant Name" -> input[name="name"]
   * - "City" -> input[name="city"]
   * - "Street and Building Number" -> input[name="address"]
   * - "Phone Number" -> input[name="contactPhoneNumber"]
   * - "Currency Symbol" -> input[name="currencySymbol"]
   */
  async fillBasicInfo(data: RestaurantFormData): Promise<void> {
    await this.page.fill('input[name="name"]', data.name);
    await this.page.fill('input[name="city"]', data.city);
    await this.page.fill('input[name="address"]', data.address);

    if (data.contactPhoneNumber) {
      await this.page.fill(
        'input[name="contactPhoneNumber"]',
        data.contactPhoneNumber,
      );
    }

    if (data.currencySymbol) {
      // Clear existing value first then fill
      await this.page.fill('input[name="currencySymbol"]', "");
      await this.page.fill('input[name="currencySymbol"]', data.currencySymbol);
    }
  }

  /**
   * Submit the basic info form and click through the remaining wizard steps.
   * The wizard has 5 steps: BasicInfo -> Branding -> Languages -> Hours -> Additional.
   * Steps 2-4 have a "Next Step" button, step 5 (last) has a "Finish" button.
   * On finish the wizard redirects to /menu/manage/{slug}/restaurant
   */
  async submitAndCompleteWizard(stepData?: WizardStepData): Promise<string> {
    // Step 1: Submit BasicInfo form - has a submit button "Next Step"
    console.log("Wizard Step 1: Submitting BasicInfo...");
    await this.page.getByRole("button", { name: /Next Step/i }).click();
    await this.page.waitForTimeout(2000);

    // Step 2: Branding - upload logo & cover images
    console.log("Wizard Step 2: Branding...");
    if (stepData?.branding) {
      await this.fillBrandingStep(stepData.branding);
    }
    await this.clickWizardNextOrFinish();
    await this.page.waitForTimeout(2000);

    // Step 3: Languages - select language(s)
    console.log("Wizard Step 3: Languages...");
    const languageNames = stepData?.languages ?? ["English"];
    await this.fillLanguagesStep(languageNames);
    await this.clickWizardNextOrFinish();
    await this.page.waitForTimeout(2000);

    // Step 4: Hours - fill business hours
    console.log("Wizard Step 4: Hours...");
    if (stepData?.businessHours) {
      await this.fillBusinessHoursStep(stepData.businessHours);
    }
    await this.clickWizardNextOrFinish();
    await this.page.waitForTimeout(2000);

    // Step 5: Additional Info (last step) - fill delivery + socials, then "Finish"
    console.log("Wizard Step 5: Additional Info...");
    if (stepData?.additionalInfo) {
      await this.fillAdditionalInfoStep(stepData.additionalInfo);
    }
    await this.clickWizardNextOrFinish();

    // Wait for the wizard to finish creating (button may show "Creating...")
    // Then wait for redirect to the management page
    console.log("Waiting for wizard to complete and redirect...");

    try {
      // Wait up to 60s for the redirect to /menu/manage/<slug>
      await this.page.waitForURL(/\/menu\/manage\/[^/]+/, { timeout: 60000 });
    } catch {
      console.log(
        "Direct URL wait failed, trying fallback navigation to dashboard...",
      );
    }

    let slug = "";
    const currentUrl = this.page.url();
    const slugMatch = currentUrl.match(/\/menu\/manage\/([^/]+)/);
    if (slugMatch && slugMatch[1]) {
      slug = slugMatch[1];
      console.log(`Reached management page with slug: ${slug}`);
    }

    if (!slug) {
      // Fallback: Navigate to dashboard to find the restaurant
      await this.page.goto("/dashboard");
      await this.page.waitForLoadState("networkidle");
      await this.page.waitForTimeout(2000);

      const manageLink = this.page.locator('a[href*="/menu/manage/"]').first();
      if (await manageLink.isVisible().catch(() => false)) {
        const href = await manageLink.getAttribute("href");
        const dashMatch = href?.match(/\/menu\/manage\/([^/]+)/);
        if (dashMatch && dashMatch[1]) {
          slug = dashMatch[1];
        }
      }
    }

    if (!slug) {
      throw new Error(
        "Could not extract restaurant slug. Wizard may not have completed successfully.",
      );
    }

    return slug;
  }

  /**
   * Click either "Next Step" or "Finish" button in the wizard.
   */
  private async clickWizardNextOrFinish(): Promise<void> {
    // Try "Next Step" first
    const nextButton = this.page.getByRole("button", { name: /Next Step/i });
    if (await nextButton.isVisible().catch(() => false)) {
      await nextButton.click();
      return;
    }

    // Then try "Finish" or "Creating..."
    const finishButton = this.page.getByRole("button", {
      name: /Finish|Creating/i,
    });
    if (await finishButton.isVisible().catch(() => false)) {
      await finishButton.click();
      return;
    }

    console.log("Warning: No wizard navigation button found");
  }

  // ─── Step 2: Branding ───────────────────────────────────────────────

  /**
   * Upload logo and/or cover image on the Branding step.
   * The BrandingStep uses EditableImage which triggers openFilePicker()
   * on hover -> click "Edit" button. The file chooser is native.
   */
  private async fillBrandingStep(branding: BrandingData): Promise<void> {
    // Upload cover image (first EditableImage on the page)
    if (branding.coverPath) {
      await this.uploadViaFilePicker(branding.coverPath, "cover", 0);
    }

    // Upload logo image (second EditableImage on the page)
    if (branding.logoPath) {
      await this.uploadViaFilePicker(branding.logoPath, "logo", 1);
    }
  }

  /**
   * Trigger a file upload via the EditableImage component's "Edit" button.
   * The EditableImage has a hover overlay (CSS group-hover) that must be
   * revealed by hovering before clicking the "Edit" button.
   * After file selection, a CropImageModal appears — we click "Confirm".
   */
  private async uploadViaFilePicker(
    filePath: string,
    label: string,
    editButtonIndex: number,
  ): Promise<void> {
    try {
      const resolvedPath = path.resolve(filePath);

      // EditableImage wraps content in a div.group.relative.
      // The "Edit" button is inside a hidden overlay that only appears
      // when the parent .group is hovered (group-hover:flex).
      // We MUST hover first, then click.
      const containers = this.page.locator(".group.relative");
      const container = containers.nth(editButtonIndex);

      // Hover to reveal the overlay with the Edit button
      await container.hover();
      await this.page.waitForTimeout(600);

      // Now the Edit button should be visible inside this container
      const editButton = container.getByRole("button", { name: /Edit/i });

      const [fileChooser] = await Promise.all([
        this.page.waitForEvent("filechooser", { timeout: 10000 }),
        editButton.click(),
      ]);
      await fileChooser.setFiles(resolvedPath);
      console.log(`Uploaded ${label} image: ${resolvedPath}`);
      await this.page.waitForTimeout(1000);

      // Handle CropImageModal — click Confirm
      await this.handleCropModal();
    } catch (error) {
      console.log(
        `Could not upload ${label} image, continuing...`,
        error instanceof Error ? error.message : error,
      );
    }
  }

  /**
   * Handle the CropImageModal that appears after image selection.
   * The modal has a "Confirm" button to accept the crop.
   */
  private async handleCropModal(): Promise<void> {
    try {
      // Wait for the crop modal to appear
      const cropDialog = this.page.locator('[role="dialog"]');
      await cropDialog.waitFor({ state: "visible", timeout: 5000 });

      const confirmBtn = cropDialog.getByRole("button", {
        name: /Confirm|Save|Accept|Done|Crop|OK/i,
      });
      if (await confirmBtn.isVisible().catch(() => false)) {
        await confirmBtn.click();
        console.log("Accepted crop — clicked Confirm");
        // Wait for the crop dialog to close
        await cropDialog
          .waitFor({ state: "hidden", timeout: 5000 })
          .catch(() => console.log("Crop dialog did not close, continuing..."));
      } else {
        // Fallback: try Close button
        const closeBtn = cropDialog.getByRole("button", { name: /Close/i });
        if (await closeBtn.isVisible().catch(() => false)) {
          await closeBtn.click();
          await this.page.waitForTimeout(500);
        }
      }
    } catch {
      console.log("No crop modal appeared, continuing...");
    }
  }

  // ─── Step 3: Languages ──────────────────────────────────────────────

  /**
   * Select language(s) in the Languages wizard step.
   * This step has TWO react-select dropdowns:
   *  1) MultiCountriesSelect (isMulti) — "Available Languages"
   *  2) Single Select — "Default Language" (options populated from selected languages)
   *
   * We must:
   *  - Select each language in the multi-select
   *  - Then pick the default language in the single-select
   */
  private async fillLanguagesStep(languageNames: string[]): Promise<void> {
    try {
      // --- 1) Select available languages in the MultiCountriesSelect ---
      // The MultiCountriesSelect is the first react-select on the page
      const controls = this.page.locator("[class*='control']");

      for (const langName of languageNames) {
        // Always click the FIRST control (multi-select for available languages)
        const multiSelect = controls.first();
        if (await multiSelect.isVisible().catch(() => false)) {
          await multiSelect.click();
          await this.page.waitForTimeout(500);

          // Type the language name to filter
          await this.page.keyboard.type(langName);
          await this.page.waitForTimeout(500);

          // Click the matching option
          const option = this.page.locator("[class*='option']").first();
          if (await option.isVisible().catch(() => false)) {
            await option.click();
            await this.page.waitForTimeout(500);
            console.log(`Selected language: ${langName}`);
          } else {
            await this.page.keyboard.press("Enter");
            await this.page.waitForTimeout(500);
            console.log(`Selected language via Enter: ${langName}`);
          }
        }
      }

      // --- 2) Select the default language ---
      // The default language dropdown is the SECOND react-select on the page.
      // After selecting available languages, the default dropdown becomes enabled.
      // We pick the first language as the default.
      await this.page.waitForTimeout(500);

      // Find the "Default Language" section and its Select
      const defaultLangControl = controls.nth(1);
      if (await defaultLangControl.isVisible().catch(() => false)) {
        await defaultLangControl.click();
        await this.page.waitForTimeout(500);

        // Pick the first available option (which should be the first selected language)
        const defaultOption = this.page.locator("[class*='option']").first();
        if (await defaultOption.isVisible().catch(() => false)) {
          await defaultOption.click();
          console.log(
            `Set default language: ${languageNames[0] ?? "first option"}`,
          );
        } else {
          // Type the first language name to find it
          await this.page.keyboard.type(languageNames[0] ?? "English");
          await this.page.waitForTimeout(300);
          await this.page.keyboard.press("Enter");
          console.log(`Set default language via Enter: ${languageNames[0]}`);
        }
        await this.page.waitForTimeout(500);
      } else {
        console.log("Warning: Default language dropdown not found");
      }
    } catch (error) {
      console.log("Could not select languages, continuing...", error);
    }
  }

  // ─── Step 4: Business Hours ─────────────────────────────────────────

  /**
   * Fill business hours in the Hours wizard step.
   * The form renders 7 rows (Sunday-Saturday) with:
   *  - input[name="hours.{index}.openTime"] (type="time")
   *  - input[name="hours.{index}.closeTime"] (type="time")
   *  - A Switch (role="switch") toggle: checked = Open, unchecked = Closed
   * By default all days start as Open 09:00-22:00.
   */
  private async fillBusinessHoursStep(
    hours: BusinessHoursData[],
  ): Promise<void> {
    try {
      for (const hour of hours) {
        const idx = hour.dayOfWeek;

        if (hour.isClosed) {
          // Toggle the switch to closed
          const switchButton = this.page.locator('[role="switch"]').nth(idx);
          if (await switchButton.isVisible().catch(() => false)) {
            const state = await switchButton.getAttribute("data-state");
            if (state === "checked") {
              await switchButton.click();
              console.log(`Day ${idx}: Set to Closed`);
            }
          }
        } else {
          // Fill open/close times
          if (hour.openTime) {
            await this.page.fill(
              `input[name="hours.${idx}.openTime"]`,
              hour.openTime,
            );
          }
          if (hour.closeTime) {
            await this.page.fill(
              `input[name="hours.${idx}.closeTime"]`,
              hour.closeTime,
            );
          }
          console.log(`Day ${idx}: ${hour.openTime} - ${hour.closeTime}`);
        }
      }
    } catch (error) {
      console.log("Could not fill business hours, continuing...", error);
    }
  }

  // ─── Step 5: Additional Info ────────────────────────────────────────

  /**
   * Fill additional info in the Additional wizard step.
   * - DeliveryPriceForm: input[name="deliveryPrice"]
   * - SocialMediaHandlesForm: input[name="facebookUrl"], etc.
   * These are embedded react-hook-form components that need a moment to render.
   */
  private async fillAdditionalInfoStep(
    data: AdditionalInfoData,
  ): Promise<void> {
    try {
      // Wait for the step content to fully render
      await this.page.waitForTimeout(1000);

      if (data.deliveryPrice !== undefined) {
        const deliveryInput = this.page.locator('input[name="deliveryPrice"]');
        await deliveryInput
          .waitFor({ state: "visible", timeout: 5000 })
          .catch(() => console.log("Delivery price input not found"));
        if (await deliveryInput.isVisible().catch(() => false)) {
          await deliveryInput.clear();
          await deliveryInput.fill(String(data.deliveryPrice));
          console.log(`✅ Delivery price: ${data.deliveryPrice}`);
        }
      }

      if (data.facebookUrl) {
        const fbInput = this.page.locator('input[name="facebookUrl"]');
        await fbInput
          .waitFor({ state: "visible", timeout: 5000 })
          .catch(() => console.log("Facebook input not found"));
        if (await fbInput.isVisible().catch(() => false)) {
          await fbInput.clear();
          await fbInput.fill(data.facebookUrl);
          console.log(`✅ Facebook: ${data.facebookUrl}`);
        }
      }

      if (data.instagramUrl) {
        const igInput = this.page.locator('input[name="instagramUrl"]');
        await igInput
          .waitFor({ state: "visible", timeout: 5000 })
          .catch(() => console.log("Instagram input not found"));
        if (await igInput.isVisible().catch(() => false)) {
          await igInput.clear();
          await igInput.fill(data.instagramUrl);
          console.log(`✅ Instagram: ${data.instagramUrl}`);
        }
      }

      if (data.googleReviewUrl) {
        const gInput = this.page.locator('input[name="googleReviewUrl"]');
        await gInput
          .waitFor({ state: "visible", timeout: 5000 })
          .catch(() => console.log("Google Review input not found"));
        if (await gInput.isVisible().catch(() => false)) {
          await gInput.clear();
          await gInput.fill(data.googleReviewUrl);
          console.log(`✅ Google Review: ${data.googleReviewUrl}`);
        }
      }
    } catch (error) {
      console.log("Could not fill additional info, continuing...", error);
    }
  }

  /**
   * Complete full restaurant creation flow.
   * Optionally pass stepData to fill all wizard steps with real data.
   */
  async createRestaurant(
    data: RestaurantFormData,
    stepData?: WizardStepData,
  ): Promise<string> {
    await this.navigateToCreatePage();
    await this.fillBasicInfo(data);
    return await this.submitAndCompleteWizard(stepData);
  }
}

/**
 * Category management helpers
 * The actual category form uses:
 * - Language tabs with translatedCategoriesData[index].name
 * - A hidden input for translatedCategoriesData[index].languageId
 * - An isVisible checkbox
 * - A Save button
 */
export class CategoryHelpers {
  constructor(private page: Page) {}

  /**
   * Click add category button.
   * The button text in English is "Add Category" from translation key addCategoryButton.addCategory
   */
  async openAddCategoryModal(): Promise<void> {
    // The "Add Category" button is on the menu creator page
    const addButton = this.page.getByRole("button", {
      name: /Add Category/i,
    });
    await addButton.click();
    await this.page.waitForSelector('[role="dialog"]', { timeout: 5000 });
  }

  /**
   * Fill category form.
   * When multiple languages are enabled, the form has a tab for each language.
   * We must fill the category name on EVERY tab, otherwise form validation
   * will prevent submission and the dialog won't close.
   */
  async fillCategoryForm(data: CategoryFormData): Promise<void> {
    const dialog = this.page.locator('[role="dialog"]');

    // Check if there are language tabs within the dialog
    const tabs = dialog.locator('[role="tab"]');
    const tabCount = await tabs.count();

    if (tabCount <= 1) {
      // Single language — just fill the first input
      const nameInput = this.page.locator(
        'input[name="translatedCategoriesData.0.name"]',
      );
      await nameInput.fill(data.name);
    } else {
      // Multiple languages — click each tab and fill its input
      for (let i = 0; i < tabCount; i++) {
        await tabs.nth(i).click();
        await this.page.waitForTimeout(300);

        const nameInput = this.page.locator(
          `input[name="translatedCategoriesData.${i}.name"]`,
        );
        if (await nameInput.isVisible().catch(() => false)) {
          await nameInput.fill(data.name);
          console.log(
            `Filled category name for language tab ${i}: "${data.name}"`,
          );
        }
      }
    }
  }

  /**
   * Submit category form
   * The Save button text comes from translation key categoryForm.save = "Save"
   */
  async submitCategory(): Promise<void> {
    await this.page
      .locator('[role="dialog"]')
      .getByRole("button", { name: /Save/i })
      .click();

    // Wait for dialog to close
    await this.page
      .locator('[role="dialog"]')
      .waitFor({ state: "hidden", timeout: 10000 });
  }

  /**
   * Add a new category (open modal, fill, submit)
   */
  async addCategory(data: CategoryFormData): Promise<void> {
    await this.openAddCategoryModal();
    await this.fillCategoryForm(data);
    await this.submitCategory();

    // Brief wait for UI to update
    await this.page.waitForTimeout(1000);
  }

  /**
   * Get all categories on page
   */
  async getCategories(): Promise<string[]> {
    const categoryElements = await this.page
      .locator('[data-testid="category-item"]')
      .all();
    const categories: string[] = [];

    for (const element of categoryElements) {
      const text = await element.textContent();
      if (text) categories.push(text.trim());
    }

    return categories;
  }
}

/**
 * Dish management helpers
 * The actual dish form uses:
 * - Language tabs with translatedDishData[index].name and translatedDishData[index].description
 * - A hidden input for translatedDishData[index].languageId
 * - CreatableSelect for ingredients (translatedDishData[index].ingredients)
 * - Regular input for price
 * - react-select for category selection
 * - ImageUploadInput for dish photo
 * - Macronutrient accordion with calories, weight, proteins, fats, carbohydrates
 * - isVisible checkbox
 */
export class DishHelpers {
  constructor(private page: Page) {}

  /**
   * Click add dish button
   * The button text is "Add Dish" (or "Add Dishes to Category" within a category section)
   */
  async openAddDishModal(categoryName?: string): Promise<void> {
    if (categoryName) {
      // Find category section and click "Add Dishes to Category" within it
      // The button inside category sections has text from menuCreator.AddDishesToCategory
      const categorySection = this.page.locator(`text=${categoryName}`);
      const addButton = categorySection
        .locator("..")
        .locator("..")
        .getByRole("button", { name: /Add Dish/i });

      if (await addButton.isVisible().catch(() => false)) {
        await addButton.click();
      } else {
        // Fallback: click the global "Add Dish" button
        await this.page
          .getByRole("button", { name: /Add Dish/i })
          .first()
          .click();
      }
    } else {
      await this.page
        .getByRole("button", { name: /Add Dish/i })
        .first()
        .click();
    }

    await this.page.waitForSelector('[role="dialog"]', { timeout: 5000 });
  }

  /**
   * Fill dish form.
   * When multiple languages are enabled, the form has tabs for each language.
   * We must fill name (and optionally description) on EVERY language tab.
   * Also handles image upload and macronutrients.
   */
  async fillDishForm(data: DishFormData): Promise<void> {
    const dialog = this.page.locator('[role="dialog"]');

    // Check for language tabs within the dialog
    const tabs = dialog.locator('[role="tab"]');
    const tabCount = await tabs.count();

    if (tabCount <= 1) {
      // Single language — fill directly
      const nameInput = this.page.locator(
        'input[name="translatedDishData.0.name"]',
      );
      await nameInput.fill(data.name);

      if (data.description) {
        const descInput = this.page.locator(
          'input[name="translatedDishData.0.description"]',
        );
        await descInput.fill(data.description);
      }
    } else {
      // Multiple languages — click each tab and fill
      for (let i = 0; i < tabCount; i++) {
        await tabs.nth(i).click();
        await this.page.waitForTimeout(300);

        const nameInput = this.page.locator(
          `input[name="translatedDishData.${i}.name"]`,
        );
        if (await nameInput.isVisible().catch(() => false)) {
          await nameInput.fill(data.name);
        }

        if (data.description) {
          const descInput = this.page.locator(
            `input[name="translatedDishData.${i}.description"]`,
          );
          if (await descInput.isVisible().catch(() => false)) {
            await descInput.fill(data.description);
          }
        }
      }
    }

    // Fill price
    const priceString = (data.price / 100).toFixed(2);
    await this.page.fill('input[name="price"]', priceString);

    // Upload dish image if imagePath is provided
    if (data.imagePath) {
      try {
        const resolvedPath = path.resolve(data.imagePath);
        console.log(`Attempting dish image upload: ${resolvedPath}`);

        // Strategy 1: Look for the AspectRatio container with border
        let imageContainer = dialog.locator(".border-gray-400").first();

        // Strategy 2: Look for the overlay button (opacity-0) which is specific to ImageUploadInput
        if ((await imageContainer.count()) === 0) {
          console.log("Bordered container not found, trying overlay button...");
          imageContainer = dialog.locator('button[class*="opacity-0"]').first();
        }

        let clicked = false;
        if (
          (await imageContainer.isVisible().catch(() => false)) ||
          (await imageContainer.count()) > 0
        ) {
          console.log("Found potential dish image container/button");
          // Ensure it's stable
          await imageContainer.scrollIntoViewIfNeeded().catch(() => {});

          try {
            const [fileChooser] = await Promise.all([
              this.page.waitForEvent("filechooser", { timeout: 7000 }),
              imageContainer.click({ force: true }),
            ]);
            await fileChooser.setFiles(resolvedPath);
            clicked = true;
            console.log("✅ Set file via image container click");
          } catch (e) {
            console.log("Failed to click image container or set file:", e);
          }
        } else {
          console.log("⚠️ Could not find visible image container");
        }

        if (clicked) {
          // Wait for the CropImageModal to open
          await this.page.waitForTimeout(1000);
          try {
            const confirmBtn = this.page.getByRole("button", {
              name: "Confirm",
              exact: true,
            });
            if (
              await confirmBtn.isVisible({ timeout: 5000 }).catch(() => false)
            ) {
              await confirmBtn.click();
              console.log("✅ Accepted dish image crop — clicked Confirm");
              await this.page.waitForTimeout(1500);
            }
          } catch {
            console.log("No crop modal appeared for dish image, continuing...");
          }
        }
      } catch (error) {
        console.log(
          "Could not upload dish image, continuing...",
          error instanceof Error ? error.message : error,
        );
      }
    }

    // Select category using react-select
    if (data.categoryName) {
      const categorySelect = this.page
        .locator('[role="dialog"]')
        .locator('.css-13cymwt-control, [class*="control"]')
        .last();
      if (await categorySelect.isVisible().catch(() => false)) {
        await categorySelect.click();
        await this.page.waitForTimeout(500);
        const option = this.page
          .locator(`[class*="option"]`)
          .filter({ hasText: data.categoryName });
        if (await option.isVisible().catch(() => false)) {
          await option.first().click();
        }
      }
    }

    // Fill ingredients using CreatableSelect
    if (data.ingredients && data.ingredients.length > 0) {
      for (const ingredient of data.ingredients) {
        const ingredientInput = this.page
          .locator('[role="dialog"]')
          .locator('[class*="control"]')
          .first()
          .locator("input");
        if (await ingredientInput.isVisible().catch(() => false)) {
          await ingredientInput.fill(ingredient);
          await ingredientInput.press("Enter");
          await this.page.waitForTimeout(200);
        }
      }
    }

    // Fill nutritional info (inside the accordion)
    if (
      data.calories !== undefined ||
      data.protein !== undefined ||
      data.fats !== undefined ||
      data.carbohydrates !== undefined
    ) {
      const accordionTrigger = this.page
        .locator('[role="dialog"]')
        .getByText(/Macronutrients|macronutrients/i);

      await accordionTrigger.scrollIntoViewIfNeeded();
      await this.page.waitForTimeout(300);

      // Check current state
      // Radix/Shadcn accordion trigger has data-state="open" or "closed"
      // Wait, 'getByText' gets the span inside trigger.
      // We need the parent trigger button for attributes.
      const triggerButton = this.page
        .locator('[role="dialog"]')
        .locator('button[type="button"][aria-controls]')
        .filter({ has: this.page.getByText(/Macronutrients|macronutrients/i) })
        .first();

      // Fallback if triggerButton locator is too specific, stick to visible check logic
      // But let's try reading attribute from the text locator's parent/ancestor
      const isVisible = await accordionTrigger.isVisible().catch(() => false);

      if (isVisible) {
        // Open if needed
        // We assume it starts CLOSED. But let's check input visibility.
        const calorieInput = this.page.locator('input[name="calories"]');
        if (!(await calorieInput.isVisible())) {
          await accordionTrigger.click();
          await this.page.waitForTimeout(500);
          console.log("Opened macronutrients accordion (was content hidden)");
        }
      }

      if (data.calories !== undefined) {
        const caloriesInput = this.page.locator('input[name="calories"]');
        await caloriesInput.scrollIntoViewIfNeeded();
        await caloriesInput.fill(data.calories.toString());
      }
      if (data.protein !== undefined) {
        await this.page.fill('input[name="proteins"]', data.protein.toString());
      }
      if (data.fats !== undefined) {
        await this.page.fill('input[name="fats"]', data.fats.toString());
      }
      if (data.carbohydrates !== undefined) {
        await this.page.fill(
          'input[name="carbohydrates"]',
          data.carbohydrates.toString(),
        );
      }

      // CLOSE the accordion so the Save button below is visible and clickable
      // Check if content is still visible
      const calorieInputRef = this.page.locator('input[name="calories"]');
      if (await calorieInputRef.isVisible().catch(() => false)) {
        await accordionTrigger.scrollIntoViewIfNeeded();
        await this.page.waitForTimeout(200);
        await accordionTrigger.click();
        await this.page.waitForTimeout(500);
        console.log("✅ Closed macronutrients accordion (content was visible)");
      } else {
        console.log("Macronutrients accordion already closed?");
      }
    }
  }

  /**
   * Submit dish form
   * The Save button text comes from translation key menuForm.save = "Save"
   */
  async submitDish(): Promise<void> {
    const saveBtn = this.page
      .locator('[role="dialog"]')
      .getByRole("button", { name: /Save/i });

    console.log("submitDish: Scrolling dialog to bottom using JS...");
    const dialogElement = this.page.locator('[role="dialog"]');
    await dialogElement.evaluate((node) => {
      node.scrollTo(0, node.scrollHeight);
    });

    console.log("submitDish: Waiting for Save button to be stable...");
    await saveBtn
      .waitFor({ state: "visible", timeout: 5000 })
      .catch(() => console.log("Save button not visible, continuing anyway"));
    await this.page.waitForTimeout(1000);

    console.log("submitDish: Dispatching 'click' event on Save button...");
    await saveBtn.dispatchEvent("click");

    // Wait for dialog to close
    console.log("submitDish: Waiting for dialog to close...");
    try {
      await dialogElement.waitFor({ state: "hidden", timeout: 10000 });
      console.log("submitDish: Dialog closed.");
    } catch (e) {
      console.log("submitDish: Dialog did not close. Checking for errors...");
      const errors = await this.page
        .locator('.text-destructive, [class*="text-red-"]')
        .allTextContents();
      if (errors.length > 0) {
        console.error("submitDish: Validation Errors found:", errors);
        throw new Error(
          `Dish form submission failed with errors: ${errors.join(", ")}`,
        );
      }
      throw e;
    }
  }

  /**
   * Add a new dish (open modal, fill, submit)
   */
  async addDish(data: DishFormData): Promise<void> {
    await this.openAddDishModal();
    await this.fillDishForm(data);
    await this.submitDish();

    // Brief wait for UI to update
    await this.page.waitForTimeout(1000);
  }
}

/**
 * Business hours helpers
 */
export class BusinessHoursHelpers {
  constructor(private page: Page) {}

  /**
   * Navigate to business hours section
   */
  async navigateToBusinessHours(): Promise<void> {
    await this.page.click("text=Business Hours, text=Hours");
    await this.page.waitForSelector('[data-testid="business-hours-form"]', {
      timeout: 5000,
    });
  }

  /**
   * Set hours for a specific day
   */
  async setDayHours(data: BusinessHoursData): Promise<void> {
    const daySelectors = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const dayName = daySelectors[data.dayOfWeek];

    if (data.isClosed) {
      await this.page.click(
        `[data-testid="day-${dayName}"] input[type="checkbox"]`,
      );
    } else {
      if (data.openTime) {
        await this.page.fill(
          `[data-testid="day-${dayName}"] input[name="openTime"]`,
          data.openTime,
        );
      }
      if (data.closeTime) {
        await this.page.fill(
          `[data-testid="day-${dayName}"] input[name="closeTime"]`,
          data.closeTime,
        );
      }
    }
  }

  /**
   * Save business hours
   */
  async saveBusinessHours(): Promise<void> {
    await this.page.click('button:has-text("Save Hours")');
    await this.page.waitForSelector("text=Saved successfully, text=Updated", {
      timeout: 5000,
    });
  }
}

/**
 * Common UI actions
 */
export class UIHelpers {
  constructor(private page: Page) {}

  /**
   * Take screenshot with timestamp
   */
  async takeScreenshot(name: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    await this.page.screenshot({
      path: `test-results/screenshots/${name}-${timestamp}.png`,
      fullPage: true,
    });
  }

  /**
   * Check if element exists
   */
  async elementExists(selector: string): Promise<boolean> {
    const element = this.page.locator(selector);
    const count = await element.count();
    return count > 0;
  }

  /**
   * Get toast/notification message
   */
  async getToastMessage(): Promise<string | null> {
    const toast = this.page.locator(
      '[role="status"], .toast, [data-testid="toast"]',
    );
    if (await toast.isVisible()) {
      return await toast.textContent();
    }
    return null;
  }

  /**
   * Wait for API call to complete
   */
  async waitForApiCall(urlPattern: string): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await this.page.waitForResponse((response: any) =>
      response.url().includes(urlPattern),
    );
  }
}

/**
 * Main helper class combining all helpers
 */
export class FeastQRHelpers {
  auth: AuthHelpers;
  restaurant: RestaurantHelpers;
  category: CategoryHelpers;
  dish: DishHelpers;
  businessHours: BusinessHoursHelpers;
  ui: UIHelpers;

  constructor(public page: Page) {
    this.auth = new AuthHelpers(page);
    this.restaurant = new RestaurantHelpers(page);
    this.category = new CategoryHelpers(page);
    this.dish = new DishHelpers(page);
    this.businessHours = new BusinessHoursHelpers(page);
    this.ui = new UIHelpers(page);
  }
}
