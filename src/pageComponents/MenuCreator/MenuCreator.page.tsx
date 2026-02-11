"use client";

import Image from "next/image";
import { Icons } from "~/components/Icons";
import { LoadingScreen } from "~/components/Loading";
import { useToast } from "~/components/ui/use-toast";
import { api } from "~/trpc/react";
import {
  AddDishButton,
  EditDishButton,
} from "./molecules/AddDishButton/AddDishButton";
import { EmptyPlaceholder } from "~/components/EmptyPlaceholder";
import {
  AddCategoryButton,
  EditCategoryButton,
} from "./molecules/AddCategoryButton/AddCategoryButton";
import { DeleteDishButton } from "./molecules/DeleteDishButton/DeleteDishButton";
import { parseDishes } from "~/utils/parseDishes";

import { useRef, useState } from "react";
import { getDefaultLanguage } from "~/utils/getDefaultLanguage";
import { MenuLanguagesSelector } from "~/components/LanguagesSelector/LanguagesSelector";
import { useTranslation } from "react-i18next";
import { Switch } from "~/components/ui/switch";
import { type AddDishFormValues } from "./molecules/DishForm/DishForm.schema";
import { useHandleFetchError } from "~/shared/hooks/useHandleFetchError";
import { redirect } from "next/navigation";
import { getImageUrl } from "~/utils/imageUrl";

export const MenuCreatorPage = ({
  params: { slug },
}: {
  params: { slug: string };
}) => {
  const { data, error, isLoading } = api.menus.getMenuBySlug.useQuery({ slug });
  const { toast } = useToast();
  const [selectedLanguageId, setSelectedLanguageId] = useState<string | null>(
    null,
  );
  const defaultLanguageSet = useRef(false);
  const { t } = useTranslation();

  useHandleFetchError({
    error,
    onError: () => {
      toast({
        title: "Error",
        description: t("notifications.menuNotFound"),
        variant: "destructive",
      });
    },
  });
  if (error) return redirect("/");
  if (isLoading) return <LoadingScreen />;

  const defaultLanguage = getDefaultLanguage(data.menuLanguages);

  if (!defaultLanguageSet.current) {
    setSelectedLanguageId(defaultLanguage.languageId);
    defaultLanguageSet.current = true;
  }

  const parsedDishes = parseDishes(
    data,
    selectedLanguageId || defaultLanguage.languageId,
  );

  return (
    <div className="my-12 flex w-full max-w-3xl flex-col gap-6 ">
      <div className="relative flex flex-col">
        {getImageUrl(data.backgroundImageUrl) ? (
          <div className="relative aspect-[3/1] w-full overflow-hidden rounded-lg shadow-sm md:aspect-[4/1]">
            <Image
              src={getImageUrl(data.backgroundImageUrl)!}
              fill
              alt="Restaurant banner"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="h-32 w-full rounded-lg bg-muted/30" />
        )}

        <div className="flex flex-col gap-4 px-2 md:flex-row md:items-end md:gap-6">
          <div className="relative -mt-10 flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-xl bg-background shadow-md ring-4 ring-background md:-mt-12 md:h-32 md:w-32">
            {getImageUrl(data.logoImageUrl) ? (
              <Image
                src={getImageUrl(data.logoImageUrl)!}
                fill
                alt="Restaurant logo"
                className="rounded-lg object-cover"
              />
            ) : (
              <Icons.store className="h-10 w-10 text-muted-foreground" />
            )}
          </div>

          <div className="flex flex-1 flex-col justify-end gap-1 pb-2">
            <h1 className="text-3xl font-bold leading-none tracking-tight md:text-4xl">
              {data.name}
            </h1>
            <div className="flex flex-row items-center gap-1.5 text-muted-foreground">
              <Icons.map size={16} />
              <h3 className="text-sm font-medium">
                {data.city}, {data.address}
              </h3>
            </div>
          </div>

          <div className="flex items-center pb-2">
            <MenuLanguagesSelector
              menuLanguages={data.menuLanguages}
              selectedLanguageId={
                selectedLanguageId || defaultLanguage.languageId
              }
              onSelectedLanguageChange={setSelectedLanguageId}
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="flex h-full flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <h2 className="text-2xl font-bold tracking-tight">
            {t("menuCreator.dishesList")}
          </h2>
          <div className="flex flex-row items-center gap-3">
            <AddDishButton />
            <AddCategoryButton />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {parsedDishes.map(({ category, dishes }) => (
          <div
            className="flex w-full flex-col gap-6"
            key={category?.id ?? "no-category"}
          >
            <hr />
            <div className="flex w-full flex-col justify-between gap-2 md:flex-row md:items-center md:gap-0 ">
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold tracking-tight">
                  {category?.name ?? t("menuCreator.noCategory")}
                </h3>
                {category &&
                  category?.categoriesTranslation.length !==
                    data.menuLanguages.length && (
                    <p className="text-xs text-red-500">
                      {t("menuCreator.categoryNotTranslated")}
                    </p>
                  )}
              </div>
              <div className="flex flex-row items-center gap-4">
                {category && (
                  <CategoryVisibilitySwitch
                    categoryId={category.id}
                    isVisible={category.isVisible}
                  />
                )}
                <AddDishButton
                  defaultValues={{
                    categoryId: category?.id || "",
                  }}
                  buttonText={t("menuCreator.AddDishesToCategory")}
                  buttonProps={{ variant: "outline" }}
                />
                {category && (
                  <EditCategoryButton
                    defaultValues={{
                      id: category.id,
                      translatedCategoriesData: category.categoriesTranslation,
                      isVisible: category.isVisible,
                    }}
                  />
                )}
              </div>
            </div>
            {dishes.length === 0 && (
              <EmptyPlaceholder className="min-h-[100px]">
                <EmptyPlaceholder.Title className="text-lg">
                  {t("menuCreator.noDishes")}
                </EmptyPlaceholder.Title>
                <EmptyPlaceholder.Description className="text-sm">
                  {t("menuCreator.noDishesDescription")}
                </EmptyPlaceholder.Description>
              </EmptyPlaceholder>
            )}
            {dishes.map((dish, idx) => (
              <>
                <DishItem
                  key={dish.id}
                  {...dish}
                  categoryId={dish.categoryId ?? undefined}
                  ingredients={dish.allIngredients}
                  translatedDishData={dish.dishesTranslation.map(
                    ({ description: dishDescription, ...rest }) => ({
                      ...rest,
                      description: dishDescription || "",
                      ingredients: [],
                    }),
                  )}
                  menuLanguages={data.menuLanguages.map((val) => ({
                    languageId: val.languageId,
                    name: val.languages.name,
                  }))}
                  currencySymbol={data.currencySymbol}
                />
                {idx !== dishes.length - 1 && (
                  <hr className="mx-auto w-11/12" />
                )}
              </>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const DishItem = ({
  id,
  name,
  description,
  price,
  pictureUrl,
  categoryId,
  translatedDishData,
  ingredients,
  calories,
  carbohydrates,
  fats,
  protein,
  menuLanguages,
  currencySymbol,
  isVisible,
}: {
  id: string;
  name: string;
  description: string | null;
  price: number;
  pictureUrl: string | null;
  categoryId?: string;
  translatedDishData: AddDishFormValues["translatedDishData"];
  ingredients: { ingredientName: string; languageId: string }[];
  calories: number | null;
  carbohydrates: number | null;
  fats: number | null;
  protein: number | null;
  menuLanguages: {
    languageId: string;
    name: string;
  }[];
  currencySymbol: string;
  isVisible: boolean;
}) => {
  const { t } = useTranslation();

  // Map translations to include ingredients for that language
  const translatedDishDataWithIngredients = translatedDishData.map(
    (translation) => ({
      ...translation,
      ingredients: ingredients
        .filter((ing) => ing.languageId === translation.languageId)
        .map((ing) => ing.ingredientName),
    }),
  );

  return (
    <div className="flex w-full flex-col justify-between gap-4 rounded-lg border p-4 shadow-sm md:flex-row md:items-center">
      <div className="flex flex-1 flex-row items-center gap-4">
        {getImageUrl(pictureUrl) && (
          <div className="relative aspect-square h-20 w-20 flex-shrink-0 md:h-24 md:w-24">
            <Image
              src={getImageUrl(pictureUrl)!}
              alt="Dish Name"
              fill
              className="rounded-md object-cover"
            />
          </div>
        )}
        <div className="flex w-full flex-col gap-1">
          <div className="flex w-full flex-row items-center gap-3">
            <p className="text-xl font-medium">{name}</p>
          </div>
          <p className="text-sm font-semibold">
            {price} {currencySymbol}
          </p>

          <p className="text-xs text-muted-foreground">{description}</p>
          {menuLanguages.length !== translatedDishData.length && (
            <p className="text-xs text-red-500">
              {t("menuCreator.dishNotTranslated")}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-row items-center gap-3 md:mt-0">
        <DishVisibilitySwitch dishId={id} isVisible={isVisible} />
        <EditDishButton
          defaultValues={{
            price: price,
            id,
            categoryId,
            translatedDishData: translatedDishDataWithIngredients,
            imageUrl: pictureUrl,
            calories: calories ?? undefined,
            carbohydrates: carbohydrates ?? undefined,
            fats: fats ?? undefined,
            proteins: protein ?? undefined,
            isVisible: isVisible,
          }}
          buttonProps={{ size: "sm", className: "h-8 px-3 text-xs" }}
        />
        <DeleteDishButton
          id={id}
          dishName={name}
          buttonProps={{ size: "sm", className: "h-8 px-3 text-xs" }}
        />
      </div>
    </div>
  );
};

const CategoryVisibilitySwitch = ({
  categoryId,
  isVisible,
}: {
  categoryId: string;
  isVisible: boolean;
}) => {
  const utils = api.useContext();
  const { toast } = useToast();
  const { t } = useTranslation();
  const { mutate } = api.menus.toggleCategoryVisibility.useMutation({
    onSuccess: (_, variables) => {
      void utils.menus.getMenuBySlug.invalidate();
      toast({
        title: variables.isVisible
          ? t("menuCreator.categoryShown", "Category is now visible")
          : t("menuCreator.categoryHidden", "Category is now hidden"),
        description: variables.isVisible
          ? t(
              "menuCreator.categoryShownDesc",
              "Customers can see this category and its dishes.",
            )
          : t(
              "menuCreator.categoryHiddenDesc",
              "This category and its dishes are hidden from customers.",
            ),
      });
    },
  });

  return (
    <Switch
      checked={isVisible}
      onCheckedChange={(checked) => {
        mutate({ categoryId, isVisible: checked });
      }}
    />
  );
};

const DishVisibilitySwitch = ({
  dishId,
  isVisible,
}: {
  dishId: string;
  isVisible: boolean;
}) => {
  const utils = api.useContext();
  const { toast } = useToast();
  const { t } = useTranslation();
  const { mutate } = api.menus.toggleDishVisibility.useMutation({
    onSuccess: (_, variables) => {
      void utils.menus.getMenuBySlug.invalidate();
      toast({
        title: variables.isVisible
          ? t("menuCreator.dishShown", "Dish is now visible")
          : t("menuCreator.dishHidden", "Dish is now hidden"),
        description: variables.isVisible
          ? t(
              "menuCreator.dishShownDesc",
              "Customers can see this dish on the menu.",
            )
          : t(
              "menuCreator.dishHiddenDesc",
              "This dish is hidden from customers.",
            ),
      });
    },
  });

  return (
    <Switch
      checked={isVisible}
      onCheckedChange={(checked) => {
        mutate({ dishId, isVisible: checked });
      }}
    />
  );
};
