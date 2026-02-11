/**
 * Restaurant Seeding Usage Examples
 *
 * This file demonstrates how to use the restaurant seeding functionality.
 * You can run these examples or adapt them for your needs.
 */

import { PrismaClient } from "@prisma/client";
import {
  RestaurantSeedingService,
  sampleRestaurants,
  SeedingProgress,
} from "./index";

const prisma = new PrismaClient();

/**
 * Example 1: Create a single restaurant with progress tracking
 */
async function createSingleRestaurant() {
  const seedingService = new RestaurantSeedingService(prisma);

  // Progress callback
  const onProgress = (progress: SeedingProgress) => {
    console.log(
      `[${progress.stage}] ${progress.message} (${progress.percentComplete}%)`,
    );
    if (progress.currentItem) {
      console.log(`  Current item: ${progress.currentItem}`);
    }
  };

  const result = await seedingService.createRestaurant(
    sampleRestaurants.italian,
    {
      userId: "user-uuid-here", // Replace with actual user ID
      skipImages: true, // Set to false if you want to upload images
      publishImmediately: true,
      onProgress,
    },
  );

  if (result.success) {
    console.log("✅ Restaurant created successfully!");
    console.log(`   ID: ${result.restaurantId}`);
    console.log(`   Slug: ${result.slug}`);
    console.log(`   Categories: ${result.createdCategories}`);
    console.log(`   Dishes: ${result.createdDishes}`);
  } else {
    console.error("❌ Failed to create restaurant:", result.error);
  }

  return result;
}

/**
 * Example 2: Create multiple restaurants
 */
async function createMultipleRestaurants() {
  const seedingService = new RestaurantSeedingService(prisma);

  const restaurants = [
    sampleRestaurants.italian,
    sampleRestaurants.asian,
    sampleRestaurants.burger,
  ];

  const results = await seedingService.createMultipleRestaurants(restaurants, {
    userId: "user-uuid-here",
    skipImages: true,
  });

  console.log("\n=== Batch Creation Results ===");
  results.forEach((result, index) => {
    if (result.success) {
      console.log(`✅ Restaurant ${index + 1}: ${result.slug}`);
    } else {
      console.error(`❌ Restaurant ${index + 1} failed:`, result.error);
    }
  });

  return results;
}

/**
 * Example 3: Create custom restaurant data
 */
async function createCustomRestaurant() {
  const seedingService = new RestaurantSeedingService(prisma);

  const customRestaurant = {
    name: "My Custom Restaurant",
    address: "123 Custom Street",
    city: "Custom City",
    contactPhoneNumber: "+1 (555) 000-0000",
    currencySymbol: "$",
    socials: {
      facebookUrl: "https://facebook.com/mycustomrestaurant",
      instagramUrl: "https://instagram.com/mycustomrestaurant",
    },
    deliveryPrice: 500, // $5.00
    businessHours: [
      { dayOfWeek: 0, openTime: "10:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 1, openTime: "10:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 2, openTime: "10:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 3, openTime: "10:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 4, openTime: "10:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 5, openTime: "10:00", closeTime: "23:00", isClosed: false },
      { dayOfWeek: 6, openTime: "10:00", closeTime: "23:00", isClosed: false },
    ],
    supportedLanguages: ["en"],
    defaultLanguage: "en",
    categories: [
      {
        translations: [{ languageCode: "en", name: "Starters" }],
        isVisible: true,
      },
      {
        translations: [{ languageCode: "en", name: "Main Course" }],
        isVisible: true,
      },
    ],
    dishes: [
      {
        price: 999,
        categoryName: "Starters",
        translations: [
          {
            languageCode: "en",
            name: "Garlic Bread",
            description: "Toasted bread with garlic butter and herbs",
            ingredients: ["bread", "garlic butter", "herbs"],
          },
        ],
        isVisible: true,
      },
      {
        price: 2499,
        categoryName: "Main Course",
        translations: [
          {
            languageCode: "en",
            name: "Grilled Salmon",
            description: "Fresh salmon with lemon butter sauce",
            ingredients: ["salmon", "lemon", "butter", "herbs"],
          },
        ],
        calories: 450,
        protein: 38,
        fats: 28,
        carbohydrates: 12,
        isVisible: true,
      },
    ],
    isPublished: true,
  };

  const result = await seedingService.createRestaurant(customRestaurant, {
    userId: "user-uuid-here",
    skipImages: true,
  });

  console.log("Custom restaurant result:", result);
  return result;
}

/**
 * Example 4: Create restaurant with images
 */
async function createRestaurantWithImages() {
  const seedingService = new RestaurantSeedingService(prisma);

  const restaurantWithImages = {
    ...sampleRestaurants.italian,
    logoImage: {
      type: "logo" as const,
      source: "url" as const,
      value: "https://example.com/logo.png",
    },
    coverImage: {
      type: "cover" as const,
      source: "url" as const,
      value: "https://example.com/cover.png",
    },
  };

  // Note: For actual image upload, you'd need to implement the image processing
  // This example assumes images are already hosted and just stores the URLs
  const result = await seedingService.createRestaurant(restaurantWithImages, {
    userId: "user-uuid-here",
    skipImages: true, // Set to false and implement image upload logic
  });

  return result;
}

/**
 * Example 5: Multi-language restaurant
 */
async function createMultilingualRestaurant() {
  const seedingService = new RestaurantSeedingService(prisma);

  const multilingualRestaurant = {
    name: "International Kitchen",
    address: "789 Global Street",
    city: "World City",
    currencySymbol: "€",
    businessHours: [
      { dayOfWeek: 0, openTime: "11:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 1, openTime: null, closeTime: null, isClosed: true },
      { dayOfWeek: 2, openTime: "11:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 3, openTime: "11:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 4, openTime: "11:00", closeTime: "22:00", isClosed: false },
      { dayOfWeek: 5, openTime: "11:00", closeTime: "23:00", isClosed: false },
      { dayOfWeek: 6, openTime: "11:00", closeTime: "23:00", isClosed: false },
    ],
    supportedLanguages: ["en", "pl", "es"],
    defaultLanguage: "en",
    categories: [
      {
        translations: [
          { languageCode: "en", name: "Appetizers" },
          { languageCode: "pl", name: "Przystawki" },
          { languageCode: "es", name: "Aperitivos" },
        ],
      },
    ],
    dishes: [
      {
        price: 1299,
        categoryName: "Appetizers",
        translations: [
          {
            languageCode: "en",
            name: "Mixed Salad",
            description: "Fresh seasonal vegetables",
            ingredients: ["lettuce", "tomatoes", "cucumber", "olive oil"],
          },
          {
            languageCode: "pl",
            name: "Sałatka Mieszana",
            description: "Świeże warzywa sezonowe",
            ingredients: ["sałata", "pomidory", "ogórek", "oliwa z oliwek"],
          },
          {
            languageCode: "es",
            name: "Ensalada Mixta",
            description: "Verduras frescas de temporada",
            ingredients: ["lechuga", "tomates", "pepino", "aceite de oliva"],
          },
        ],
      },
    ],
    isPublished: true,
  };

  const result = await seedingService.createRestaurant(multilingualRestaurant, {
    userId: "user-uuid-here",
    skipImages: true,
  });

  return result;
}

// Main execution
async function main() {
  console.log("🚀 Restaurant Seeding Examples\n");

  try {
    // Run example 1
    console.log("=== Example 1: Single Restaurant ===");
    await createSingleRestaurant();

    // Uncomment to run other examples:
    // console.log("\n=== Example 2: Multiple Restaurants ===");
    // await createMultipleRestaurants();

    // console.log("\n=== Example 3: Custom Restaurant ===");
    // await createCustomRestaurant();

    // console.log("\n=== Example 4: Restaurant with Images ===");
    // await createRestaurantWithImages();

    // console.log("\n=== Example 5: Multilingual Restaurant ===");
    // await createMultilingualRestaurant();
  } catch (error) {
    console.error("Error running examples:", error);
  } finally {
    await prisma.$disconnect();
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

export {
  createSingleRestaurant,
  createMultipleRestaurants,
  createCustomRestaurant,
  createRestaurantWithImages,
  createMultilingualRestaurant,
};
