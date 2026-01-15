"use client";

import { useTranslation } from "react-i18next";

interface Category {
  id: string;
  name: string;
  count: number;
}

interface CategoryTabsProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onCategorySelect: (categoryId: string | null) => void;
  totalCount: number;
}

export const CategoryTabs = ({
  categories,
  selectedCategoryId,
  onCategorySelect,
}: CategoryTabsProps) => {
  const { t } = useTranslation();

  return (
    <div className="scrollbar-hide flex items-center gap-6 overflow-x-auto">
      {/* All/Popular Tab */}
      <button
        onClick={() => onCategorySelect(null)}
        className={`relative flex-shrink-0 pb-3 text-sm transition-colors ${
          selectedCategoryId === null
            ? "font-semibold text-gray-900"
            : "font-medium text-gray-400 hover:text-gray-600"
        }`}
      >
        {t("restaurantProfile.allCategories", "All Categories")}
        {selectedCategoryId === null && (
          <span className="absolute bottom-0 left-0 h-0.5 w-full bg-gray-900" />
        )}
      </button>

      {/* Individual Category Tabs */}
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategorySelect(category.id)}
          className={`relative flex-shrink-0 whitespace-nowrap pb-3 text-sm transition-colors ${
            selectedCategoryId === category.id
              ? "font-semibold text-gray-900"
              : "font-medium text-gray-400 hover:text-gray-600"
          }`}
        >
          {category.name}
          {selectedCategoryId === category.id && (
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-gray-900" />
          )}
        </button>
      ))}
    </div>
  );
};
