/**
 * Global Teardown for E2E Tests
 * Runs once after all tests complete
 */

import { PrismaClient } from "@prisma/client";

async function globalTeardown() {
  console.log("\n🧹 Starting E2E Test Global Teardown...\n");

  const prisma = new PrismaClient();

  try {
    // Optional: Clean up test data
    // Uncomment the following lines if you want to automatically clean up test restaurants

    // const testRestaurantPattern = "test-";
    // const deletedRestaurants = await prisma.menus.deleteMany({
    //   where: {
    //     name: {
    //       startsWith: testRestaurantPattern,
    //     },
    //   },
    // });
    // console.log(`🗑️  Cleaned up ${deletedRestaurants.count} test restaurants`);

    console.log("✅ Global teardown completed\n");
  } catch (error) {
    console.error("❌ Global teardown failed:", error);
    // Don't throw - we don't want to fail the test run during cleanup
  } finally {
    await prisma.$disconnect();
  }
}

export default globalTeardown;
