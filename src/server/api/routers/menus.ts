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
} from "~/server/supabase/storagePaths";
import {
  storageBucketsNames,
  supabase,
} from "~/server/supabase/supabaseClient";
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
 * Fetch the user's active subscription price ID from Paddle
 * Returns null if no active subscription
 */
const getUserSubscriptionPriceId = async (
  email: string,
): Promise<string | null> => {
  try {
    // Find customer by email
    const customerCollection = paddle.customers.list({ email: [email] });
    const customers = await customerCollection.next();

    if (!customers || customers.length === 0) {
      return null;
    }

    const customer = customers[0];
    if (!customer) return null;

    // Get subscriptions for this customer
    const subscriptionCollection = paddle.subscriptions.list({
      customerId: [customer.id],
    });
    const subscriptions = await subscriptionCollection.next();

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
  } catch (error) {
    console.error("[Menus] Error fetching subscription:", error);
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

export const menusRouter = createTRPCRouter({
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
        backgroundImgUrl: asOptionalField(z.string().url()).nullable(),
      }),
    )
    .mutation(({ ctx, input }) => {
      if (input.backgroundImgUrl === null) {
        const menusPromise = ctx.db.menus.update({
          where: {
            id: input.menuId,
            userId: ctx.user.id,
          },
          data: {
            backgroundImageUrl: null,
          },
        });

        const imagePromise = supabase()
          .storage.from(storageBucketsNames.menus)
          .remove([
            generateBackgroundImagePath({
              menuId: input.menuId,
              userId: ctx.user.id,
            }),
          ]);

        return Promise.all([imagePromise, menusPromise]).then((val) => val[1]);
      }

      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          backgroundImageUrl: input.backgroundImgUrl,
        },
      });
    }),
  updateMenuLogoImg: privateProcedure
    .input(
      z.object({
        menuId: z.string(),
        logoImgUrl: asOptionalField(z.string().url()).nullable(),
      }),
    )
    .mutation(({ ctx, input }) => {
      if (input.logoImgUrl === null) {
        const menusPromise = ctx.db.menus.update({
          where: {
            id: input.menuId,
            userId: ctx.user.id,
          },
          data: {
            logoImageUrl: null,
          },
        });

        const imagePromise = supabase()
          .storage.from(storageBucketsNames.menus)
          .remove([
            generateMenuImagePath({
              menuId: input.menuId,
              userId: ctx.user.id,
            }),
          ]);

        return Promise.all([imagePromise, menusPromise]).then((val) => val[1]);
      }

      return ctx.db.menus.update({
        where: {
          id: input.menuId,
          userId: ctx.user.id,
        },
        data: {
          logoImageUrl: input.logoImgUrl,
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
              data: input.ingredients.map((ingredient) => ({
                ingredientName: ingredient,
              })),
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
              data: input.ingredients.map((ingredient) => ({
                ingredientName: ingredient,
              })),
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
        imageUrl: asOptionalField(z.string().url()).nullable(),
      }),
    )
    .mutation(({ ctx, input }) => {
      if (input.imageUrl === null) {
        const dishesPromise = ctx.db.dishes.update({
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

        const imagePromise = supabase()
          .storage.from(storageBucketsNames.menus)
          .remove([
            generateDishImagePath({
              dishId: input.dishId,
              userId: ctx.user.id,
            }),
          ]);

        return Promise.all([imagePromise, dishesPromise]).then((val) => val[1]);
      }

      return ctx.db.dishes.update({
        where: {
          id: input.dishId,
          menus: {
            userId: ctx.user.id,
          },
        },
        data: {
          pictureUrl: input.imageUrl,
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
});
