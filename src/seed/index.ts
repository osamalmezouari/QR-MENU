/**
 * Restaurant Seeding Module
 *
 * This module provides automated restaurant creation functionality for FeastQR.
 * It allows you to create complete restaurants with menus, categories, dishes,
 * translations, and images programmatically.
 *
 * @example
 * ```typescript
 * import { RestaurantSeedingService, sampleRestaurants } from '~/seed';
 * import { PrismaClient } from '@prisma/client';
 *
 * const prisma = new PrismaClient();
 * const seedingService = new RestaurantSeedingService(prisma);
 *
 * // Create a restaurant from sample data
 * const result = await seedingService.createRestaurant(
 *   sampleRestaurants.italian,
 *   { userId: 'user-uuid-here' }
 * );
 *
 * console.log(`Created restaurant: ${result.slug}`);
 * ```
 */

// Types
export type {
  BusinessHourInput,
  IngredientInput,
  DishTranslationInput,
  DishInput,
  CategoryTranslationInput,
  CategoryInput,
  SocialMediaInput,
  RestaurantTranslationInput,
  ImageInput,
  RestaurantSeedData,
  RestaurantCreationResult,
  SeedingOptions,
  SeedingProgress,
  LanguageMapping,
  CategoryMapping,
} from "./types";

// Sample Data
export {
  sampleRestaurants,
  italianRestaurant,
  asianFusionRestaurant,
  burgerRestaurant,
} from "./data/sample-restaurants";

// Services
export {
  RestaurantSeedingService,
  createRestaurantSeedingService,
} from "./services/restaurant-seeding.service";

// Utilities
export {
  downloadImage,
  base64ToBuffer,
  getContentType,
  generateImageFileName,
  validateImageInput,
  processImageBuffer,
  processImagesBatch,
  createPlaceholderImage,
  generateImageUrl,
} from "./utils/image-utils";

export type {
  ImageUploadResult,
  ProcessedImage,
  ImageProcessOptions,
} from "./utils/image-utils";
