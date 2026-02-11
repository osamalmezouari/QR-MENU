/**
 * Global Setup for E2E Tests
 * Runs once before all tests
 */

import { PrismaClient } from "@prisma/client";

async function globalSetup() {
  console.log("🚀 Starting E2E Test Global Setup...\n");

  const prisma = new PrismaClient();

  try {
    // Verify database connection
    await prisma.$connect();
    console.log("✅ Database connection verified");

    // Check if test user exists, create if not
    const testEmail = process.env.TEST_USER_EMAIL || "oussamalm147@gmail.com";
    const existingUser = await prisma.profiles.findUnique({
      where: { email: testEmail },
    });

    if (!existingUser) {
      console.log(
        `⚠️  Test user (${testEmail}) not found. Some tests may fail.`,
      );
      console.log(
        "   Please ensure you have a test user set up for E2E testing.",
      );
    } else {
      console.log(`✅ Test user verified: ${testEmail}`);
    }

    // Verify required environment variables
    const requiredEnvVars = [
      "NEXT_PUBLIC_SUPABASE_URL",
      "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    ];

    const missingVars = requiredEnvVars.filter(
      (varName) => !process.env[varName],
    );

    if (missingVars.length > 0) {
      console.warn(
        "⚠️  Missing environment variables:",
        missingVars.join(", "),
      );
    } else {
      console.log("✅ Environment variables verified");
    }

    console.log("\n✅ Global setup completed\n");
  } catch (error) {
    console.error("❌ Global setup failed:", error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

export default globalSetup;
