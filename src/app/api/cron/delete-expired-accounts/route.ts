import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { getStorageProvider } from "~/server/storage";

const prisma = new PrismaClient();

/**
 * API endpoint to delete expired accounts
 * Call this endpoint daily via cron job
 *
 * Security: Add a secret header check if needed
 * Example cron: 0 0 * * * (daily at midnight)
 */
export async function GET(request: Request) {
  try {
    // Optional: Add authorization check
    // const authHeader = request.headers.get('authorization');
    // if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    //   return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    // }

    console.log("🔍 Checking for expired accounts...");

    const now = new Date();

    // Find all accounts where scheduledDeletionAt has passed
    const expiredAccounts = await prisma.profiles.findMany({
      where: {
        scheduledDeletionAt: {
          lte: now,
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

    if (expiredAccounts.length === 0) {
      return NextResponse.json({
        message: "No expired accounts found",
        deleted: 0,
        imagesDeleted: 0,
      });
    }

    const storage = getStorageProvider();
    let totalDeletedImages = 0;
    let totalDeletedAccounts = 0;

    for (const account of expiredAccounts) {
      console.log(`Processing account: ${account.email}`);

      const imagesToDelete: string[] = [];

      // Collect all image paths
      for (const menu of account.menus) {
        if (menu.backgroundImageUrl)
          imagesToDelete.push(menu.backgroundImageUrl);
        if (menu.logoImageUrl) imagesToDelete.push(menu.logoImageUrl);

        for (const dish of menu.dishes) {
          if (dish.pictureUrl) imagesToDelete.push(dish.pictureUrl);
        }
      }

      // Delete images from S3
      if (imagesToDelete.length > 0) {
        try {
          await storage.deleteMany(imagesToDelete);
          totalDeletedImages += imagesToDelete.length;
        } catch (error) {
          console.error(`Error deleting images for ${account.email}:`, error);
        }
      }

      // Delete user profile
      try {
        await prisma.profiles.delete({
          where: { id: account.id },
        });
        totalDeletedAccounts++;
      } catch (error) {
        console.error(`Error deleting account ${account.email}:`, error);
      }
    }

    return NextResponse.json({
      message: "Cleanup completed",
      deleted: totalDeletedAccounts,
      imagesDeleted: totalDeletedImages,
      accounts: expiredAccounts.map((a) => a.email),
    });
  } catch (error) {
    console.error("Error during account cleanup:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
