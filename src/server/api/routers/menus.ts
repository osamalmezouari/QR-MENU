import { type PrismaClient } from "@prisma/client";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { menuValidationSchema } from "~/components/MenuForm/MenuForm.schema";
import { addCategoryValidationSchema } from "~/pageComponents/MenuCreator/molecules/CategoryForm/CategoryForm.schema";
import { addDishValidationSchema } from "~/pageComponents/MenuCreator/molecules/DishForm/DishForm.schema";

import { socialMediaValidationSchema } from "~/pageComponents/RestaurantDashboard/molecules/SocialMediaHandles/SocialMediaHandles.schema";
import {
  createTRPCRouter,
  privateProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import {
  generateBackgroundImagePath,
  generateDishImagePath,
  generateMenuImagePath,
  generateCoverImagePath,
  generateLogoImagePath,
} from "~/server/supabase/storagePaths";
import { getStorageProvider } from "~/server/storage";
// NOTE: processImage is imported dynamically inside uploadImage mutation
// to avoid bundling sharp at the top level (causes webpack errors)
import { asOptionalField } from "~/utils/utils";
import { paddle } from "~/lib/paddle";
import { env } from "~/env.mjs";

const prepareTextForSlug = (text: string) => {
  return text.replace(" ", "-").toLowerCase();
};

const generateMenuSlug = ({ name, city }: { name: string; city: string }) => {
  const randomNumber = Math.random().toString().slice(2, 5);
  const slug = `${prepareTextForSlug(name)}-${prepareTextForSlug(
    city,
  )}-${randomNumber}`;
  const alphaNumericSlug = slug.replace(/[^a-z0-9]+/gi, "-").toLowerCase();

  return alphaNumericSlug;
};

export const POLISH_LANGUAGE_NAME = "Polish";

/**
 * Get the maximum number of restaurants allowed for a subscription price ID
 * Starter (monthly or yearly): 1 restaurant
 * Pro (monthly or yearly): 3 restaurants
 * Business/Custom: Unlimited (999)
 * No subscription: 0 (must subscribe)
 */
const getMaxMenusForPriceId = (priceId: string | null): number => {
  if (!priceId) return 0; // No subscription = no restaurants

  const starterYearlyPriceId = env.PADDLE_STARTER_PRICE_ID;
  const proYearlyPriceId = env.PADDLE_PRO_PRICE_ID;
  const starterMonthlyPriceId = env.PADDLE_STARTER_MONTHLY_PRICE_ID;
  const proMonthlyPriceId = env.PADDLE_PRO_MONTHLY_PRICE_ID;

  // Starter plans (monthly or yearly) = 1 restaurant
  if (priceId === starterYearlyPriceId || priceId === starterMonthlyPriceId)
    return 1;

  // Pro plans (monthly or yearly) = 3 restaurants
  if (priceId === proYearlyPriceId || priceId === proMonthlyPriceId) return 3;

  // Any other price ID is considered Business/Custom (unlimited)
  return 999;
};

/**
 * Helper to add timeout to promises
 */
const withTimeout = <T>(promise: Promise<T>, ms: number): Promise<T> => {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Operation timed out after ${ms}ms`));
    }, ms);
    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

/**
 * Helper to retry an async operation with exponential backoff
 */
const withRetry = async <T>(
  operation: () => Promise<T>,
  retries: number = 3,
  baseDelayMs: number = 1000,
): Promise<T> => {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (attempt < retries - 1) {
        const delay = baseDelayMs * Math.pow(2, attempt);
        console.log(
          `[Paddle] Retry attempt ${
            attempt + 1
          }/${retries} after ${delay}ms...`,
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
};

/**
 * Fetch the user's active subscription price ID from Paddle
 * Returns null if no active subscription
 *
 * Includes retry logic and timeout handling for network stability
 */
const getUserSubscriptionPriceId = async (
  email: string,
): Promise<string | null> => {
  try {
    return await withRetry(
      async () => {
        // Find customer by email (with 15s timeout)
        const customerCollection = paddle.customers.list({ email: [email] });
        const customers = await withTimeout(customerCollection.next(), 15000);

        if (!customers || customers.length === 0) {
          return null;
        }

        const customer = customers[0];
        if (!customer) return null;

        // Get subscriptions for this customer (with 15s timeout)
        const subscriptionCollection = paddle.subscriptions.list({
          customerId: [customer.id],
        });
        const subscriptions = await withTimeout(
          subscriptionCollection.next(),
          15000,
        );

        if (!subscriptions || subscriptions.length === 0) {
          return null;
        }

        // Find active subscription (including trialing)
        const activeSubscription = subscriptions.find(
          (sub) =>
            sub.status === "active" ||
            sub.status === "trialing" ||
            sub.status === "past_due",
        );

        if (!activeSubscription) {
          return null;
        }

        // Return the first item's price ID
        return activeSubscription.items[0]?.price?.id ?? null;
      },
      3,
      2000,
    ); // 3 retries with 2s base delay (2s, 4s, 8s)
  } catch (error) {
    console.error("[Menus] Error fetching subscription after retries:", error);
    // On complete failure, return null (no subscription detected)
    // This is safer than blocking the user entirely
    return null;
  }
};

const getFullMenu = async (slug: string, db: PrismaClient) =>
  db.menus.findFirst({
    where: {
      slug: slug,
    },
    select: {
      name: true,
      slug: true,
      address: true,
      city: true,
      contactNumber: true,
      currencySymbol: true,
      backgroundImageUrl: true,
      logoImageUrl: true,
      id: true,
      isPublished: true,
      facebookUrl: true,
      googleReviewUrl: true,
      instagramUrl: true,
      deliveryPrice: true,
      businessHours: {
        select: {
          dayOfWeek: true,
          openTime: true,
          closeTime: true,
          isClosed: true,
        },
        orderBy: {
          dayOfWeek: "asc",
        },
      },
      dishes: {
        select: {
          id: true,
          menuId: true,
          categoryId: true,
          dishesTranslation: {
            select: {
              name: true,
              description: true,
              languageId: true,
            },
          },
          price: true,
          carbohydrates: true,
          fats: true,
          protein: true,
          calories: true,
          isVisible: true,
          dishIngredients: {
            select: {
              ingredientName: true,
              languageId: true,
            },
          },

          pictureUrl: true,
        },
      },
      categories: {
        select: {
          id: true,
          isVisible: true,
          categoriesTranslation: {
            select: {
              name: true,
              languageId: true,
            },
          },
        },
      },
      menuLanguages: {
        select: {
          languageId: true,
          menuId: true,
          isDefault: true,
          languages: {
            select: {
              name: true,
              isoCode: true,
              flagUrl: true,
              id: true,
            },
          },
        },
      },
    },
  });

const fullRestaurantValidationSchema = z.object({
  menu: menuValidationSchema,
  socials: socialMediaValidationSchema.optional(),
  deliveryPrice: z.number().nullable().optional(),
  languageIds: z.array(z.string()),
  defaultLanguageId: z.string().optional(),
  hours: z.array(
    z.object({
      dayOfWeek: z.number().min(0).max(6),
      openTime: z.string().nullable(),
      closeTime: z.string().nullable(),
      isClosed: z.boolean(),
    }),
  ),
  imagePaths: z
    .object({
      logo: z.string().nullable().optional(),
      cover: z.string().nullable().optional(),
    })
    .optional(),
});

export const menusRouter = createTRPCRouter({
  createFullRestaurant: privateProcedure
    .input(fullRestaurantValidationSchema)
    .mutation(async ({ ctx, input }) => {
      const {
        menu: menuData,
        socials,
        deliveryPrice,
        languageIds,
        defaultLanguageId,
        hours,
        imagePaths,
      } = input;

      const userEmail = ctx.user.email;
      if (!userEmail) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "User email is required",
        });
      }

      // 1. Check Limits
      const priceId = await getUserSubscriptionPriceId(userEmail);
      const maxMenus = getMaxMenusForPriceId(priceId);
      const currentMenuCount = await ctx.db.menus.count({
        where: { userId: ctx.user.id },
      });

      if (currentMenuCount >= maxMenus && maxMenus !== 0) {
        if (maxMenus === 0) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "You need an active subscription.",
          });
        }
        throw new TRPCError({
          code: "FORBIDDEN",
          message: `Limit reached: ${maxMenus}`,
        });
      }

      // 2. Transaction
      return await ctx.db.$transaction(async (prisma) => {
        // Create Menu
        const newMenu = await prisma.menus.create({
          data: {
            name: menuData.name,
            address: menuData.address,
            city: menuData.city,
            slug: generateMenuSlug({
              name: menuData.name,
              city: menuData.city,
            }),
            userId: ctx.user.id,
            contactNumber: menuData.contactPhoneNumber,
            currencySymbol: menuData.currencySymbol,
            isPublished: false,
            deliveryPrice: deliveryPrice,
            facebookUrl: socials?.facebookUrl || null,
            instagramUrl: socials?.instagramUrl || null,
            googleReviewUrl: socials?.googleReviewUrl || null,
            logoImageUrl: imagePaths?.logo || null,
            backgroundImageUrl: imagePaths?.cover || null,
          },
        });

        // Add Languages
        // Ensure default language is in the list
        const finalLanguageIds = new Set(languageIds);
        if (defaultLanguageId) finalLanguageIds.add(defaultLanguageId);

        // If no default provided but languages exist, pick first
        let specificDefault = defaultLanguageId;
        if (!specificDefault && finalLanguageIds.size > 0) {
          specificDefault = Array.from(finalLanguageIds)[0];
        }

        // If no languages at all, add Polish as default fallback (legacy behavior)
        if (finalLanguageIds.size === 0) {
          // We need the ID for Polish.
          const polishLang = await prisma.languages.findUnique({
            where: { name: POLISH_LANGUAGE_NAME },
          });
          if (polishLang) {
            finalLanguageIds.add(polishLang.id);
            specificDefault = polishLang.id;
          }
        }

        if (finalLanguageIds.size > 0) {
          await prisma.menuLanguages.createMany({
            data: Array.from(finalLanguageIds).map((langId) => ({
              menuId: newMenu.id,
              languageId: langId,
              isDefault: langId === specificDefault,
            })),
          });
        }

        // Add Hours
        if (hours && hours.length > 0) {
          await prisma.businessHours.createMany({
            data: hours.map((h) => ({
              menuId: newMenu.id,
              dayOfWeek: h.dayOfWeek,
              openTime: h.openTime,
              closeTime: h.closeTime,
              isClosed: h.isClosed,
            })),
          });
        }

        return newMenu;
      });
    }),

  getMenus: privateProcedure.query(({ ctx }) => {
    return ctx.db.menus.findMany({
      where: {
        userId: ctx.user.id,
      },
    });
  }),

  /**
   * Get the user's restaurant limits based on their subscription
   */
  getMenuLimits: privateProcedure.query(async ({ ctx }) => {
    const userEmail = ctx.user.email;

    // Count existing restaurants
    const currentCount = await ctx.db.menus.count({
      where: { userId: ctx.user.id },
    });

    if (!userEmail) {
      return {
        currentCount,
        maxAllowed: 0,
        canCreate: false,
        planName: null,
      };
    }

    // Get subscription price ID
    const priceId = await getUserSubscriptionPriceId(userEmail);
    const maxAllowed = getMaxMenusForPriceId(priceId);

    // Determine plan name for display
    let planName: string | null = null;
    if (priceId === env.PADDLE_STARTER_PRICE_ID) {
      planName = "Starter";
    } else if (priceId === env.PADDLE_PRO_PRICE_ID) {
      planName = "Pro";
    } else if (priceId) {
      planName = "Business";
    }

    return {
      currentCount,
      maxAllowed,
      canCreate: currentCount < maxAllowed,
      planName,
    };
  }),

  getDishesByCategory: privateProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const menu = await ctx.db.menus.findFirst({
        where: {
          slug: input.slug,
        },
        select: {
          id: true,
        },
      });

      if (!menu) {
        return [];
      }

      // Get categories for this menu
      const categories = await ctx.db.categories.findMany({
        where: {
          menuId: menu.id,
        },
        select: {
          id: true,
          categoriesTranslation: true,
        },
      });

      // Get dishes for this menu
      const dishes = await ctx.db.dishes.findMany({
        where: {
          menuId: menu.id,
        },
        select: {
          id: true,
          dishesTranslation: true,
          price: true,
          categoryId: true,
          pictureUrl: true,
        },
      });

      // Group dishes by category
      return categories.map((category) => ({
        ...category,
        dishes: dishes.filter((dish) => dish.categoryId === category.id),
      }));
    }),

  upsertMenu: privateProcedure
    .input(menuValidationSchema)
    .mutation(async ({ ctx, input }) => {
      // Check if this is a CREATE operation (no existing menu ID)
      const isCreating = !input.id;

      if (isCreating) {
        // Check subscription limits
        const userEmail = ctx.user.email;
        if (!userEmail) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "User email is required",
          });
        }

        // Get user's subscription price ID
        const priceId = await getUserSubscriptionPriceId(userEmail);
        const maxMenus = getMaxMenusForPriceId(priceId);

        // Count existing restaurants for this user
        const currentMenuCount = await ctx.db.menus.count({
          where: { userId: ctx.user.id },
        });

        // Check if limit reached
        if (currentMenuCount >= maxMenus) {
          if (maxMenus === 0) {
            throw new TRPCError({
              code: "FORBIDDEN",
              message:
                "You need an active subscription to create restaurants. Please subscribe to a plan.",
            });
          }
          throw new TRPCError({
            code: "FORBIDDEN",
            message: `You have reached your plan's limit of ${maxMenus} restaurant${
              maxMenus > 1 ? "s" : ""
            }. Please upgrade your plan to create more.`,
          });
        }
      }

      return await ctx.db.menus.upsert({
        where: {
          id: input.id || "00000000-0000-0000-0000-000000000000",
          userId: ctx.user.id,
        },
        create: {
          name: input.name,
          address: input.address,
          city: input.city,
          slug: generateMenuSlug({
            name: input.name,
            city: input.city,
          }),
          userId: ctx.user.id,
          contactNumber: input.contactPhoneNumber,
          currencySymbol: input.currencySymbol,
          isPublished: false,
          menuLanguages: {
            create: {
              isDefault: true,
              languages: {
                connect: {
                  name: POLISH_LANGUAGE_NAME,
                },
              },
            },
          },
        },
        update: {
          name: input.name,
          address: input.address,
          city: input.city,
          slug: generateMenuSlug({
            name: input.name,
            city: input.city,
          }),
          contactNumber: input.contactPhoneNumber,
          currencySymbol: input.currencySymbol,
        },
      });
    }),
  updateMenuSocials: privateProcedure
    .input(socialMediaValidationSchema.extend({ menuId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          facebookUrl: input.facebookUrl || null,
          instagramUrl: input.instagramUrl || null,
          googleReviewUrl: input.googleReviewUrl || null,
        },
      });
    }),
  upsertBusinessHours: privateProcedure
    .input(
      z.object({
        menuId: z.string(),
        hours: z.array(
          z.object({
            dayOfWeek: z.number().min(0).max(6),
            openTime: z.string().nullable(),
            closeTime: z.string().nullable(),
            isClosed: z.boolean(),
          }),
        ),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      // Verify user owns this menu
      const menu = await ctx.db.menus.findFirst({
        where: { id: input.menuId, userId: ctx.user.id },
      });

      if (!menu) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Menu not found",
        });
      }

      // Upsert each day's hours
      const upsertPromises = input.hours.map((hour) =>
        ctx.db.businessHours.upsert({
          where: {
            menuId_dayOfWeek: {
              menuId: input.menuId,
              dayOfWeek: hour.dayOfWeek,
            },
          },
          create: {
            menuId: input.menuId,
            dayOfWeek: hour.dayOfWeek,
            openTime: hour.openTime,
            closeTime: hour.closeTime,
            isClosed: hour.isClosed,
          },
          update: {
            openTime: hour.openTime,
            closeTime: hour.closeTime,
            isClosed: hour.isClosed,
          },
        }),
      );

      return Promise.all(upsertPromises);
    }),
  updateDeliveryPrice: privateProcedure
    .input(
      z.object({
        menuId: z.string(),
        deliveryPrice: z.number().nullable(),
      }),
    )
    .mutation(({ ctx, input }) => {
      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          deliveryPrice: input.deliveryPrice,
        },
      });
    }),
  updateMenuBackgroundImg: privateProcedure
    .input(
      z.object({
        menuId: z.string(),
        // Accept relative path (not full URL) or null to delete
        backgroundImgPath: z.string().nullable(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (input.backgroundImgPath === null) {
        // Delete existing image from storage
        const storage = getStorageProvider();
        await storage.delete(
          generateCoverImagePath({
            restaurantId: input.menuId,
          }),
        );

        return ctx.db.menus.update({
          where: {
            id: input.menuId,
            userId: ctx.user.id,
          },
          data: {
            backgroundImageUrl: null,
          },
        });
      }

      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          backgroundImageUrl: input.backgroundImgPath,
        },
      });
    }),
  updateMenuLogoImg: privateProcedure
    .input(
      z.object({
        menuId: z.string(),
        // Accept relative path (not full URL) or null to delete
        logoImgPath: z.string().nullable(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (input.logoImgPath === null) {
        // Delete existing image from storage
        const storage = getStorageProvider();
        await storage.delete(
          generateLogoImagePath({
            restaurantId: input.menuId,
          }),
        );

        return ctx.db.menus.update({
          where: {
            id: input.menuId,
            userId: ctx.user.id,
          },
          data: {
            logoImageUrl: null,
          },
        });
      }

      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          logoImageUrl: input.logoImgPath,
        },
      });
    }),
  getMenuBySlug: privateProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const menu = await getFullMenu(input.slug, ctx.db);

      if (!menu) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Menu not found",
        });
      }

      return menu;
    }),
  getPublicMenuBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      const menu = await getFullMenu(input.slug, ctx.db);

      if (!menu) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Menu not found",
        });
      }

      return menu;
    }),

  upsertDish: privateProcedure
    .input(addDishValidationSchema.extend({ menuId: z.string() }))
    .mutation(({ ctx, input }) => {
      // Flatten ingredients from all translations
      const allIngredients = input.translatedDishData.flatMap((translation) =>
        (translation.ingredients || []).map((ingredientName) => ({
          ingredientName,
          languageId: translation.languageId,
        })),
      );

      return ctx.db.dishes.upsert({
        where: {
          id: input.id || "00000000-0000-0000-0000-000000000000",
          menus: {
            userId: ctx.user.id,
            id: input.menuId,
          },
        },
        create: {
          price: input.price,
          menuId: input.menuId,
          categoryId: input.categoryId || null,
          isVisible: input.isVisible,
          dishesTranslation: {
            createMany: {
              data: input.translatedDishData.map((translation) => ({
                description: translation.description,
                languageId: translation.languageId,
                name: translation.name,
              })),
            },
          },
          carbohydrates: input.carbohydrates ?? null,
          fats: input.fats ?? null,
          protein: input.proteins ?? null,
          calories: input.calories ?? null,
          dishIngredients: {
            createMany: {
              data: allIngredients,
            },
          },
        },
        update: {
          categoryId: input.categoryId || null,
          price: input.price,
          isVisible: input.isVisible,
          carbohydrates: input.carbohydrates ?? null,
          fats: input.fats ?? null,
          protein: input.proteins ?? null,
          calories: input.calories ?? null,
          dishIngredients: {
            deleteMany: {
              dishId: input.id,
            },
            createMany: {
              data: allIngredients,
            },
          },
          dishesTranslation: {
            deleteMany: {
              dishId: input.id,
            },
            createMany: {
              data: input.translatedDishData.map((translation) => ({
                description: translation.description,
                languageId: translation.languageId,
                name: translation.name,
              })),
            },
          },
        },
      });
    }),
  updateDishImageUrl: privateProcedure
    .input(
      z.object({
        dishId: z.string(),
        // Accept relative path (not full URL) or null to delete
        imagePath: z.string().nullable(),
        menuId: z.string().optional(), // For constructing delete path
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (input.imagePath === null) {
        // Delete existing image from storage if menuId is provided
        if (input.menuId) {
          const storage = getStorageProvider();
          await storage.delete(
            generateDishImagePath({
              restaurantId: input.menuId,
              dishId: input.dishId,
            }),
          );
        }

        return ctx.db.dishes.update({
          where: {
            id: input.dishId,
            menus: {
              userId: ctx.user.id,
            },
          },
          data: {
            pictureUrl: null,
          },
        });
      }

      return ctx.db.dishes.update({
        where: {
          id: input.dishId,
          menus: {
            userId: ctx.user.id,
          },
        },
        data: {
          pictureUrl: input.imagePath,
        },
      });
    }),

  upsertCategory: privateProcedure
    .input(addCategoryValidationSchema.extend({ menuId: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.categories.upsert({
        where: {
          id: input.id || "00000000-0000-0000-0000-000000000000",
          menus: {
            userId: ctx.user.id,
          },
        },
        create: {
          menuId: input.menuId,
          isVisible: input.isVisible,
          categoriesTranslation: {
            createMany: {
              data: input.translatedCategoriesData.map((translation) => ({
                languageId: translation.languageId,
                name: translation.name,
              })),
            },
          },
        },
        update: {
          isVisible: input.isVisible,
          categoriesTranslation: {
            deleteMany: {
              categoryId: input.id,
            },
            createMany: {
              data: input.translatedCategoriesData.map((translation) => ({
                languageId: translation.languageId,
                name: translation.name,
              })),
            },
          },
        },
      });
    }),
  getCategoriesBySlug: privateProcedure
    .input(z.object({ menuSlug: z.string() }))
    .query(({ ctx, input }) => {
      return ctx.db.categories.findMany({
        where: {
          menus: {
            slug: input.menuSlug,
          },
        },
        select: {
          id: true,
          categoriesTranslation: {
            select: {
              name: true,
              languageId: true,
            },
          },
        },
      });
    }),
  deleteCategory: privateProcedure
    .input(z.object({ categoryId: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.categories.delete({
        where: {
          id: input.categoryId,
          menus: {
            userId: ctx.user.id,
          },
        },
      });
    }),
  deleteDish: privateProcedure
    .input(z.object({ dishId: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.dishes.delete({
        where: {
          id: input.dishId,
          menus: {
            userId: ctx.user.id,
          },
        },
      });
    }),

  deleteMenu: privateProcedure
    .input(z.object({ menuId: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.menus.delete({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
      });
    }),
  publishMenu: privateProcedure
    .input(z.object({ menuId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // TODO: Add subscription check after billing is re-implemented
      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          isPublished: true,
        },
      });
    }),
  unpublishMenu: privateProcedure
    .input(z.object({ menuId: z.string() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          isPublished: false,
        },
      });
    }),
  toggleDishVisibility: privateProcedure
    .input(z.object({ dishId: z.string(), isVisible: z.boolean() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.dishes.update({
        where: {
          id: input.dishId,
          menus: {
            userId: ctx.user.id,
          },
        },
        data: {
          isVisible: input.isVisible,
        },
      });
    }),
  toggleCategoryVisibility: privateProcedure
    .input(z.object({ categoryId: z.string(), isVisible: z.boolean() }))
    .mutation(({ ctx, input }) => {
      return ctx.db.categories.update({
        where: {
          id: input.categoryId,
          menus: {
            userId: ctx.user.id,
          },
        },
        data: {
          isVisible: input.isVisible,
        },
      });
    }),

  /**
   * Upload an image to cloud storage
   *
   * Client sends base64-encoded image data, server processes (resize, convert to WebP)
   * and uploads to the configured storage provider. Returns the relative path.
   *
   * This keeps sharp (image processing) server-side to avoid client bundling issues.
   */
  uploadImage: privateProcedure
    .input(
      z.object({
        /** Base64-encoded image data */
        base64Data: z.string(),
        /** Target path for the image (e.g., "restaurants/123/logo.webp") */
        path: z.string(),
      }),
    )
    .mutation(async ({ input }) => {
      try {
        // Decode base64 to buffer
        // Handle data URL format (data:image/png;base64,xxx) or raw base64
        const base64Content = input.base64Data.includes(",")
          ? input.base64Data.split(",")[1]!
          : input.base64Data;

        const buffer = Buffer.from(base64Content, "base64");

        // Dynamic import to avoid bundling sharp at the router top level
        const { processImage } = await import(
          "~/server/storage/imageProcessor"
        );

        // Process image: resize and convert to WebP
        const processedBuffer = await processImage(buffer, {
          maxWidth: 1600,
          quality: 80,
        });

        // Upload to storage provider
        const storage = getStorageProvider();
        const result = await storage.upload(input.path, processedBuffer, {
          contentType: "image/webp",
          cacheControl: "public, max-age=31536000, immutable",
        });

        return { path: result.path };
      } catch (error) {
        console.error("Error uploading image:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message:
            error instanceof Error ? error.message : "Failed to upload image",
        });
      }
    }),
});
