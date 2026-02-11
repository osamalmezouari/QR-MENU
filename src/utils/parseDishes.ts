import { type RouterOutputs } from "~/trpc/shared";
import { getCategoryTranslations } from "./categoriesUtils";

export type FullMenuOutput = RouterOutputs["menus"]["getMenuBySlug"];

export const parseDishes = <T extends FullMenuOutput>(
  menu: T,
  selectedLanguage: string,
  filterHidden = false,
) => {
  // Filter out hidden categories if filterHidden is true
  const visibleCategories = filterHidden
    ? menu.categories.filter((category) => category.isVisible !== false)
    : menu.categories;

  // Filter out hidden dishes if filterHidden is true
  const visibleDishes = filterHidden
    ? menu.dishes.filter((dish) => dish.isVisible !== false)
    : menu.dishes;

  const translatedCategories = visibleCategories.map((category) => ({
    ...category,
    name: getCategoryTranslations({ category, languageId: selectedLanguage }),
  }));
  const categorizedDishes = translatedCategories.map((category) => ({
    category,
    dishes:
      visibleDishes.filter((dish) => dish.categoryId === category.id) || [],
  }));

  const dishesWithoutCategories = visibleDishes.filter(
    (dish) => !dish.categoryId,
  );

  const allDishesWithCategories = [
    ...categorizedDishes,
    {
      category: null,
      dishes: dishesWithoutCategories,
    },
  ];

  const sortedDishesByCategoryName = categorizedDishes.sort((a, b) => {
    return a.category?.name.localeCompare(b.category?.name);
  });

  const noCategoryDishes = allDishesWithCategories.filter(
    (dish) => dish.category === null,
  );

  const sortedDishes = [...noCategoryDishes, ...sortedDishesByCategoryName];

  const selectedLanguageDishes = sortedDishes.map((category) => {
    const dishes = category.dishes.map((dish) => {
      const selectedDishesTranslation = dish.dishesTranslation.find(
        (translation) => translation.languageId === selectedLanguage,
      );
      const backupTranslation = dish.dishesTranslation?.[0] ?? {
        name: "-",
        description: "-",
      };

      // Filter ingredients by selected language
      const filteredIngredients = dish.dishIngredients.filter(
        (ingredient) =>
          (ingredient as { languageId?: string }).languageId ===
          selectedLanguage,
      );

      // Fallback to any ingredients if none found for selected language
      const dishIngredients =
        filteredIngredients.length > 0
          ? filteredIngredients
          : dish.dishIngredients;

      if (!selectedDishesTranslation)
        return {
          ...dish,
          name: backupTranslation.name,
          description: backupTranslation.description,
          dishIngredients,
          allIngredients: dish.dishIngredients, // Preserve unfiltered ingredients
        };

      return {
        ...dish,
        ...selectedDishesTranslation,
        dishIngredients,
        allIngredients: dish.dishIngredients, // Preserve unfiltered ingredients
      };
    });

    return {
      category: category.category,
      dishes,
    };
  });

  return selectedLanguageDishes;
};
