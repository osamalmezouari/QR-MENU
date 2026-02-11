/**
 * Restaurant Seeding Service
 * Automates the creation of complete restaurants with menus, categories, dishes, and images
 */

import { PrismaClient } from "@prisma/client";
import { TRPCError } from "@trpc/server";
import {
  RestaurantSeedData,
  RestaurantCreationResult,
  SeedingOptions,
  SeedingProgress,
  LanguageMapping,
  CategoryMapping,
} from "../types";

export class RestaurantSeedingService {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  /**
   * Main method to create a complete restaurant from seed data
   */
  async createRestaurant(
    data: RestaurantSeedData,
    options: SeedingOptions,
  ): Promise<RestaurantCreationResult> {
    const {
      userId,
      skipImages = false,
      publishImmediately = false,
      onProgress,
    } = options;

    const result: RestaurantCreationResult = {
      success: false,
      createdCategories: 0,
      createdDishes: 0,
      uploadedImages: 0,
    };

    try {
      // Step 1: Report progress
      this.reportProgress(onProgress, {
        stage: "initializing",
        message: "Starting restaurant creation...",
        percentComplete: 0,
      });

      // Step 2: Get language mappings
      const languageMapping = await this.getLanguageMapping(
        data.supportedLanguages,
      );

      // Validate that all languages exist
      const missingLanguages = data.supportedLanguages.filter(
        (lang) => !languageMapping[lang],
      );
      if (missingLanguages.length > 0) {
        throw new Error(`Languages not found: ${missingLanguages.join(", ")}`);
      }

      // Step 3: Create restaurant
      this.reportProgress(onProgress, {
        stage: "creating_restaurant",
        message: `Creating restaurant: ${data.name}`,
        percentComplete: 10,
      });

      const slug = this.generateMenuSlug(data.name, data.city);

      const restaurant = await this.prisma.menus.create({
        data: {
          name: data.name,
          address: data.address,
          city: data.city,
          slug,
          userId,
          contactNumber: data.contactPhoneNumber || null,
          currencySymbol: data.currencySymbol,
          isPublished: publishImmediately || data.isPublished || false,
          facebookUrl: data.socials?.facebookUrl || null,
          instagramUrl: data.socials?.instagramUrl || null,
          googleReviewUrl: data.socials?.googleReviewUrl || null,
          deliveryPrice: data.deliveryPrice || null,
          logoImageUrl: data.logoImage?.value || null,
          backgroundImageUrl: data.coverImage?.value || null,
        },
      });

      result.restaurantId = restaurant.id;
      result.slug = restaurant.slug;

      // Step 4: Create menu languages
      await this.createMenuLanguages(
        restaurant.id,
        data.supportedLanguages,
        data.defaultLanguage,
        languageMapping,
      );

      // Step 5: Create business hours
      if (data.businessHours && data.businessHours.length > 0) {
        await this.createBusinessHours(restaurant.id, data.businessHours);
      }

      // Step 6: Create categories
      this.reportProgress(onProgress, {
        stage: "creating_categories",
        message: `Creating ${data.categories.length} categories...`,
        percentComplete: 30,
      });

      const categoryMapping = await this.createCategories(
        restaurant.id,
        data.categories,
        languageMapping,
      );
      result.createdCategories = data.categories.length;

      // Step 7: Create dishes
      this.reportProgress(onProgress, {
        stage: "creating_dishes",
        message: `Creating ${data.dishes.length} dishes...`,
        percentComplete: 50,
        currentItem: data.dishes[0]?.translations[0]?.name,
      });

      await this.createDishes(
        restaurant.id,
        data.dishes,
        categoryMapping,
        languageMapping,
        onProgress,
      );
      result.createdDishes = data.dishes.length;

      // Step 8: Upload images (if not skipped)
      if (!skipImages) {
        this.reportProgress(onProgress, {
          stage: "uploading_images",
          message: "Processing images...",
          percentComplete: 80,
        });
        // Note: Image upload is handled separately through the storage provider
        // You can implement image upload logic here if needed
        result.uploadedImages = 0; // Increment as images are uploaded
      }

      // Step 9: Complete
      this.reportProgress(onProgress, {
        stage: "completed",
        message: `Restaurant "${data.name}" created successfully!`,
        percentComplete: 100,
      });

      result.success = true;
      return result;
    } catch (error) {
      this.reportProgress(onProgress, {
        stage: "error",
        message:
          error instanceof Error ? error.message : "Unknown error occurred",
        percentComplete: 0,
      });

      result.success = false;
      result.error =
        error instanceof Error ? error.message : "Unknown error occurred";
      return result;
    }
  }

  /**
   * Generate a unique slug for the menu
   */
  private generateMenuSlug(name: string, city: string): string {
    const prepareTextForSlug = (text: string) => {
      return text.replace(/\s+/g, "-").toLowerCase();
    };

    const randomNumber = Math.random().toString().slice(2, 5);
    const slug = `${prepareTextForSlug(name)}-${prepareTextForSlug(
      city,
    )}-${randomNumber}`;
    const alphaNumericSlug = slug.replace(/[^a-z0-9]+/gi, "-").toLowerCase();

    return alphaNumericSlug;
  }

  /**
   * Get language UUIDs from ISO codes
   */
  private async getLanguageMapping(
    isoCodes: string[],
  ): Promise<LanguageMapping> {
    const languages = await this.prisma.languages.findMany({
      where: {
        isoCode: {
          in: isoCodes,
        },
      },
      select: {
        id: true,
        isoCode: true,
      },
    });

    const mapping: LanguageMapping = {};
    languages.forEach((lang) => {
      mapping[lang.isoCode] = lang.id;
    });

    return mapping;
  }

  /**
   * Create menu language associations
   */
  private async createMenuLanguages(
    menuId: string,
    supportedLanguages: string[],
    defaultLanguage: string,
    languageMapping: LanguageMapping,
  ): Promise<void> {
    const menuLanguageData = supportedLanguages
      .filter((isoCode) => languageMapping[isoCode])
      .map((isoCode) => ({
        menuId,
        languageId: languageMapping[isoCode]!,
        isDefault: isoCode === defaultLanguage,
      }));

    if (menuLanguageData.length > 0) {
      await this.prisma.menuLanguages.createMany({
        data: menuLanguageData,
      });
    }
  }

  /**
   * Create business hours
   */
  private async createBusinessHours(
    menuId: string,
    hours: {
      dayOfWeek: number;
      openTime: string | null;
      closeTime: string | null;
      isClosed: boolean;
    }[],
  ): Promise<void> {
    const businessHoursData = hours.map((hour) => ({
      menuId,
      dayOfWeek: hour.dayOfWeek,
      openTime: hour.openTime,
      closeTime: hour.closeTime,
      isClosed: hour.isClosed,
    }));

    await this.prisma.businessHours.createMany({
      data: businessHoursData,
    });
  }

  /**
   * Create categories with translations
   */
  private async createCategories(
    menuId: string,
    categories: RestaurantSeedData["categories"],
    languageMapping: LanguageMapping,
  ): Promise<CategoryMapping> {
    const categoryMapping: CategoryMapping = {};

    for (const category of categories) {
      // Create category
      const createdCategory = await this.prisma.categories.create({
        data: {
          menuId,
          isVisible: category.isVisible ?? true,
        },
      });

      // Store mapping (use first translation name as key)
      const categoryName = category.translations[0]?.name || "Unknown";
      categoryMapping[categoryName] = createdCategory.id;

      // Create translations
      const translationData = category.translations
        .filter((translation) => languageMapping[translation.languageCode])
        .map((translation) => ({
          categoryId: createdCategory.id,
          languageId: languageMapping[translation.languageCode]!,
          name: translation.name,
        }));

      if (translationData.length > 0) {
        await this.prisma.categoriesTranslation.createMany({
          data: translationData,
        });
      }
    }

    return categoryMapping;
  }

  /**
   * Create dishes with translations and ingredients
   */
  private async createDishes(
    menuId: string,
    dishes: RestaurantSeedData["dishes"],
    categoryMapping: CategoryMapping,
    languageMapping: LanguageMapping,
    onProgress?: (progress: SeedingProgress) => void,
  ): Promise<void> {
    const totalDishes = dishes.length;

    for (let i = 0; i < dishes.length; i++) {
      const dish = dishes[i]!;
      const progressPercent = 50 + Math.round((i / totalDishes) * 30);

      this.reportProgress(onProgress, {
        stage: "creating_dishes",
        message: `Creating dish ${i + 1} of ${totalDishes}...`,
        percentComplete: progressPercent,
        currentItem: dish.translations[0]?.name,
      });

      // Find category ID
      const categoryId = categoryMapping[dish.categoryName] || null;

      // Create dish
      const createdDish = await this.prisma.dishes.create({
        data: {
          menuId,
          categoryId,
          price: dish.price,
          pictureUrl: dish.pictureUrl || null,
          carbohydrates: dish.carbohydrates ?? null,
          fats: dish.fats ?? null,
          protein: dish.protein ?? null,
          calories: dish.calories ?? null,
          weight: dish.weight ?? null,
          isVisible: dish.isVisible ?? true,
        },
      });

      // Create translations
      const translationData = dish.translations
        .filter((translation) => languageMapping[translation.languageCode])
        .map((translation) => ({
          dishId: createdDish.id,
          languageId: languageMapping[translation.languageCode]!,
          name: translation.name,
          description: translation.description,
        }));

      if (translationData.length > 0) {
        await this.prisma.dishesTranslation.createMany({
          data: translationData,
        });
      }

      // Create ingredients
      const allIngredients = dish.translations.flatMap((translation) => {
        const langId = languageMapping[translation.languageCode];
        if (!langId) return [];
        return (translation.ingredients || []).map((ingredientName) => ({
          dishId: createdDish.id,
          ingredientName,
          languageId: langId,
        }));
      });

      if (allIngredients.length > 0) {
        await this.prisma.dishIngredient.createMany({
          data: allIngredients,
        });
      }
    }
  }

  /**
   * Helper to report progress
   */
  private reportProgress(
    onProgress: ((progress: SeedingProgress) => void) | undefined,
    progress: SeedingProgress,
  ): void {
    if (onProgress) {
      onProgress(progress);
    }
  }

  /**
   * Create multiple restaurants in batch
   */
  async createMultipleRestaurants(
    restaurants: RestaurantSeedData[],
    options: SeedingOptions,
  ): Promise<RestaurantCreationResult[]> {
    const results: RestaurantCreationResult[] = [];

    for (const restaurantData of restaurants) {
      const result = await this.createRestaurant(restaurantData, options);
      results.push(result);
    }

    return results;
  }
}

// Export singleton instance creator
export const createRestaurantSeedingService = (prisma: PrismaClient) => {
  return new RestaurantSeedingService(prisma);
};
