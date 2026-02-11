/**
 * E2E Test Data Setup Script
 * Creates test restaurant with full data for E2E testing
 *
 * Usage: npx tsx src/e2e/setup/create-test-data.ts
 */

import { PrismaClient } from "@prisma/client";
import { RestaurantSeedingService } from "../../seed/services/restaurant-seeding.service";
import { italianRestaurantFixture } from "../fixtures/test-data";

const prisma = new PrismaClient();

async function createTestData() {
  console.log("🚀 Creating E2E Test Data...\n");

  try {
    // Verify database connection
    await prisma.$connect();
    console.log("✅ Database connected");

    // Get test user
    const testEmail = "oussamalm147@gmail.com";
    const user = await prisma.profiles.findUnique({
      where: { email: testEmail },
    });

    if (!user) {
      console.error(`❌ Test user not found: ${testEmail}`);
      console.log("\nPlease create this user in Supabase first!");
      process.exit(1);
    }

    console.log(`✅ Found test user: ${user.email} (${user.id})`);

    // Check if test restaurant already exists
    const existingRestaurant = await prisma.menus.findFirst({
      where: {
        userId: user.id,
        name: {
          contains: "E2E Test",
        },
      },
    });

    if (existingRestaurant) {
      console.log(
        `\n⚠️  Test restaurant already exists: ${existingRestaurant.name}`,
      );
      console.log(`   Slug: ${existingRestaurant.slug}`);
      console.log("\n✅ Test data is ready!");
      return;
    }

    // Create seeding service
    const seedingService = new RestaurantSeedingService(prisma);

    // Prepare test data
    const timestamp = Date.now();
    const testData = {
      name: `E2E Test Restaurant ${timestamp}`,
      address: italianRestaurantFixture.restaurant.address,
      city: italianRestaurantFixture.restaurant.city,
      contactPhoneNumber:
        italianRestaurantFixture.restaurant.contactPhoneNumber,
      currencySymbol: italianRestaurantFixture.restaurant.currencySymbol || "$",
      supportedLanguages: ["en"],
      defaultLanguage: "en",
      businessHours:
        italianRestaurantFixture.businessHours?.map((h) => ({
          dayOfWeek: h.dayOfWeek,
          openTime: h.openTime || null,
          closeTime: h.closeTime || null,
          isClosed: h.isClosed,
        })) || [],
      categories: italianRestaurantFixture.categories.map((c) => ({
        translations: c.languageCode
          ? [{ languageCode: c.languageCode, name: c.name }]
          : [{ languageCode: "en", name: c.name }],
        isVisible: true,
      })),
      dishes: italianRestaurantFixture.dishes.map((d) => ({
        price: d.price,
        categoryName: d.categoryName,
        translations: d.languageCode
          ? [
              {
                languageCode: d.languageCode,
                name: d.name,
                description: d.description || "",
                ingredients: d.ingredients || [],
              },
            ]
          : [
              {
                languageCode: "en",
                name: d.name,
                description: d.description || "",
                ingredients: d.ingredients || [],
              },
            ],
        calories: d.calories,
        protein: d.protein,
        fats: d.fats,
        carbohydrates: d.carbohydrates,
        isVisible: true,
      })),
      isPublished: true,
    };

    console.log("\n📋 Creating test restaurant with:");
    console.log(`   Name: ${testData.name}`);
    console.log(`   Categories: ${testData.categories.length}`);
    console.log(`   Dishes: ${testData.dishes.length}`);

    // Create restaurant
    const result = await seedingService.createRestaurant(testData, {
      userId: user.id,
      skipImages: true,
      publishImmediately: true,
      onProgress: (progress) => {
        console.log(`   [${progress.stage}] ${progress.message}`);
      },
    });

    if (result.success) {
      console.log("\n✅ Test restaurant created successfully!");
      console.log(`   ID: ${result.restaurantId}`);
      console.log(`   Slug: ${result.slug}`);
      console.log(`   Categories: ${result.createdCategories}`);
      console.log(`   Dishes: ${result.createdDishes}`);
      console.log("\n🎯 E2E test data is ready!");
      console.log("\nRun tests with:");
      console.log("   npm run test:e2e");
    } else {
      console.error("\n❌ Failed to create test restaurant:");
      console.error(result.error);
      process.exit(1);
    }
  } catch (error) {
    console.error("\n❌ Error creating test data:");
    console.error(error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Run if called directly
if (require.main === module) {
  createTestData();
}

export { createTestData };
