/**
 * Database Verification Utilities for E2E Tests
 * Helps verify that UI actions correctly saved data to the database
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export interface RestaurantVerificationData {
  name: string;
  address: string;
  city: string;
  slug?: string;
  userId?: string;
}

export interface CategoryVerificationData {
  name: string;
  menuId: string;
  languageCode: string;
}

export interface DishVerificationData {
  name: string;
  price: number;
  categoryName: string;
  menuId: string;
  languageCode: string;
}

/**
 * Verify restaurant was created in database
 */
export async function verifyRestaurantExists(
  data: RestaurantVerificationData,
): Promise<{ exists: boolean; restaurant: any | null; error?: string }> {
  try {
    const whereClause: any = {
      name: data.name,
      address: data.address,
      city: data.city,
    };

    if (data.slug) {
      whereClause.slug = data.slug;
    }

    if (data.userId) {
      whereClause.userId = data.userId;
    }

    const restaurant = await prisma.menus.findFirst({
      where: whereClause,
      include: {
        categories: {
          include: {
            categoriesTranslation: true,
          },
        },
        dishes: {
          include: {
            dishesTranslation: true,
            dishIngredients: true,
          },
        },
        menuLanguages: {
          include: {
            languages: true,
          },
        },
        businessHours: true,
      },
    });

    return {
      exists: !!restaurant,
      restaurant,
    };
  } catch (error) {
    return {
      exists: false,
      restaurant: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Verify category was created in database
 */
export async function verifyCategoryExists(
  data: CategoryVerificationData,
): Promise<{ exists: boolean; category: any | null; error?: string }> {
  try {
    // First get language ID from code
    const language = await prisma.languages.findFirst({
      where: { isoCode: data.languageCode },
    });

    if (!language) {
      return {
        exists: false,
        category: null,
        error: `Language not found: ${data.languageCode}`,
      };
    }

    const category = await prisma.categories.findFirst({
      where: {
        menuId: data.menuId,
        categoriesTranslation: {
          some: {
            languageId: language.id,
            name: data.name,
          },
        },
      },
      include: {
        categoriesTranslation: true,
      },
    });

    return {
      exists: !!category,
      category,
    };
  } catch (error) {
    return {
      exists: false,
      category: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Verify dish was created in database
 */
export async function verifyDishExists(
  data: DishVerificationData,
): Promise<{ exists: boolean; dish: any | null; error?: string }> {
  try {
    // Get language ID
    const language = await prisma.languages.findFirst({
      where: { isoCode: data.languageCode },
    });

    if (!language) {
      return {
        exists: false,
        dish: null,
        error: `Language not found: ${data.languageCode}`,
      };
    }

    // Find the category first
    const category = await prisma.categories.findFirst({
      where: {
        menuId: data.menuId,
        categoriesTranslation: {
          some: {
            languageId: language.id,
            name: data.categoryName,
          },
        },
      },
    });

    if (!category) {
      return {
        exists: false,
        dish: null,
        error: `Category not found: ${data.categoryName}`,
      };
    }

    const dish = await prisma.dishes.findFirst({
      where: {
        menuId: data.menuId,
        categoryId: category.id,
        price: data.price,
        dishesTranslation: {
          some: {
            languageId: language.id,
            name: data.name,
          },
        },
      },
      include: {
        dishesTranslation: true,
        dishIngredients: true,
      },
    });

    return {
      exists: !!dish,
      dish,
    };
  } catch (error) {
    return {
      exists: false,
      dish: null,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Get full restaurant data for verification
 */
export async function getRestaurantFullData(slug: string) {
  return prisma.menus.findUnique({
    where: { slug },
    include: {
      categories: {
        include: {
          categoriesTranslation: {
            include: {
              languages: true,
            },
          },
        },
      },
      dishes: {
        include: {
          dishesTranslation: {
            include: {
              languages: true,
            },
          },
          dishIngredients: {
            include: {
              languages: true,
            },
          },
        },
      },
      menuLanguages: {
        include: {
          languages: true,
        },
      },
      businessHours: true,
    },
  });
}

/**
 * Clean up test data
 */
export async function cleanupTestData(
  userId: string,
  restaurantNamePattern: string,
) {
  try {
    // Delete restaurants matching pattern for this user
    const deletedMenus = await prisma.menus.deleteMany({
      where: {
        userId,
        name: {
          contains: restaurantNamePattern,
        },
      },
    });

    return {
      success: true,
      deletedCount: deletedMenus.count,
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Verify business hours
 */
export async function verifyBusinessHours(
  menuId: string,
  expectedHours: Array<{
    dayOfWeek: number;
    openTime: string | null;
    closeTime: string | null;
    isClosed: boolean;
  }>,
): Promise<{ valid: boolean; errors: string[] }> {
  const errors: string[] = [];

  try {
    const hours = await prisma.businessHours.findMany({
      where: { menuId },
    });

    for (const expected of expectedHours) {
      const actual = hours.find((h) => h.dayOfWeek === expected.dayOfWeek);

      if (!actual) {
        errors.push(`Missing business hours for day ${expected.dayOfWeek}`);
        continue;
      }

      if (actual.isClosed !== expected.isClosed) {
        errors.push(
          `Day ${expected.dayOfWeek}: Expected isClosed=${expected.isClosed}, got ${actual.isClosed}`,
        );
      }

      if (!expected.isClosed) {
        if (actual.openTime !== expected.openTime) {
          errors.push(
            `Day ${expected.dayOfWeek}: Expected openTime=${expected.openTime}, got ${actual.openTime}`,
          );
        }
        if (actual.closeTime !== expected.closeTime) {
          errors.push(
            `Day ${expected.dayOfWeek}: Expected closeTime=${expected.closeTime}, got ${actual.closeTime}`,
          );
        }
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  } catch (error) {
    return {
      valid: false,
      errors: [error instanceof Error ? error.message : "Unknown error"],
    };
  }
}

/**
 * Close database connection
 */
export async function closeDatabaseConnection() {
  await prisma.$disconnect();
}

export { prisma };
