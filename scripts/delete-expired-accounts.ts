import { PrismaClient } from "@prisma/client";
import { getStorageProvider } from "../src/server/storage";

const prisma = new PrismaClient();

/**
 * Script to delete expired user accounts and their associated S3 images
 * Run this script daily via cron job or scheduler
 *
 * Usage:
 *   ts-node scripts/delete-expired-accounts.ts
 *   or
 *   npx tsx scripts/delete-expired-accounts.ts
 */
async function deleteExpiredAccounts() {
  console.log("🔍 Checking for expired accounts...");

  const now = new Date();

  // Find all accounts where scheduledDeletionAt has passed
  const expiredAccounts = await prisma.profiles.findMany({
    where: {
      scheduledDeletionAt: {
        lte: now, // Less than or equal to now
      },
    },
    include: {
      menus: {
        include: {
          dishes: true,
        },
      },
    },
  });

  console.log(`Found ${expiredAccounts.length} expired account(s) to delete`);

  if (expiredAccounts.length === 0) {
    console.log("✅ No expired accounts found");
    return;
  }

  const storage = getStorageProvider();
  let totalDeletedImages = 0;
  let totalDeletedAccounts = 0;

  for (const account of expiredAccounts) {
    console.log(
      `\n🗑️  Processing account: ${account.email} (ID: ${account.id})`,
    );

    const imagesToDelete: string[] = [];

    // Collect all image paths from menus
    for (const menu of account.menus) {
      if (menu.backgroundImageUrl) {
        imagesToDelete.push(menu.backgroundImageUrl);
        console.log(`  📷 Found background image: ${menu.backgroundImageUrl}`);
      }
      if (menu.logoImageUrl) {
        imagesToDelete.push(menu.logoImageUrl);
        console.log(`  📷 Found logo image: ${menu.logoImageUrl}`);
      }

      // Collect images from dishes
      for (const dish of menu.dishes) {
        if (dish.pictureUrl) {
          imagesToDelete.push(dish.pictureUrl);
          console.log(`  📷 Found dish image: ${dish.pictureUrl}`);
        }
      }
    }

    // Delete images from S3
    if (imagesToDelete.length > 0) {
      try {
        console.log(
          `  🧹 Deleting ${imagesToDelete.length} image(s) from S3...`,
        );
        await storage.deleteMany(imagesToDelete);
        totalDeletedImages += imagesToDelete.length;
        console.log(
          `  ✅ Deleted ${imagesToDelete.length} images successfully`,
        );
      } catch (error) {
        console.error(
          `  ❌ Error deleting images for ${account.email}:`,
          error,
        );
        // Continue with account deletion even if image deletion fails
        // This prevents accounts from being stuck in deletion state
      }
    } else {
      console.log(`  ℹ️  No images to delete`);
    }

    // Delete user profile (cascade delete will remove all database records)
    try {
      console.log(`  🗑️  Deleting account from database...`);
      await prisma.profiles.delete({
        where: { id: account.id },
      });
      totalDeletedAccounts++;
      console.log(`  ✅ Successfully deleted account: ${account.email}`);
    } catch (error) {
      console.error(`  ❌ Error deleting account ${account.email}:`, error);
    }
  }

  console.log("\n📊 Deletion Summary:");
  console.log(`   Accounts deleted: ${totalDeletedAccounts}`);
  console.log(`   Images deleted: ${totalDeletedImages}`);
  console.log("✅ Cleanup completed!");
}

// Run the script
deleteExpiredAccounts()
  .catch((error) => {
    console.error("❌ Fatal error during cleanup:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
