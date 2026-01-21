"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

interface DishDetailsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  dish: {
    id: string;
    name: string;
    description: string | null;
    pictureUrl: string | null;
    price: number | null;
    calories: number | null;
    protein: number | null;
    carbohydrates: number | null;
    fats: number | null;
    weight?: number | null;
    dishIngredients?: Array<{ ingredientName: string }>;
  };
  currencySymbol: string;
}

export const DishDetailsDialog = ({
  isOpen,
  onClose,
  dish,
  currencySymbol,
}: DishDetailsDialogProps) => {
  const { t } = useTranslation();
  const [isClosing, setIsClosing] = useState(false);

  // Handle close with animation
  const handleClose = () => {
    setIsClosing(true);
    // Wait for animation to complete before actually closing
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300); // Match the animation duration
  };

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      // Prevent body scroll when dialog is open
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const nutritionData = [
    {
      label: String(t("dishDetails.calories", "Calories")),
      value: dish.calories,
      unit: "",
    },
    {
      label: String(t("dishDetails.protein", "Protein")),
      value: dish.protein,
      unit: "g",
    },
    {
      label: String(t("dishDetails.carbs", "Carbs")),
      value: dish.carbohydrates,
      unit: "g",
    },
    {
      label: String(t("dishDetails.fat", "Fat")),
      value: dish.fats,
      unit: "g",
    },
    {
      label: String(t("dishDetails.weight", "Weight")),
      value: dish.weight,
      unit: "g",
    },
  ];

  const hasNutritionData = nutritionData.some((item) => item.value != null);
  const hasIngredients =
    dish.dishIngredients && dish.dishIngredients.length > 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity ${
          isClosing ? "duration-300 animate-out fade-out" : ""
        }`}
        onClick={handleClose}
      />

      {/* Dialog Container - Responsive */}
      <div className="fixed inset-x-0 bottom-0 z-50 sm:inset-0 sm:flex sm:items-center sm:justify-center">
        {/* Mobile: Bottom Sheet & Desktop: Centered Dialog */}
        <div
          className={`relative max-h-[90vh] w-full overflow-hidden rounded-t-3xl bg-white ${
            isClosing
              ? "duration-300 animate-out slide-out-to-bottom sm:duration-200 sm:fade-out sm:zoom-out-95"
              : "duration-300 animate-in slide-in-from-bottom sm:duration-200 sm:fade-in sm:zoom-in-95"
          } sm:max-h-[85vh] sm:max-w-lg sm:rounded-2xl`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-lg backdrop-blur-sm transition-colors hover:bg-white hover:text-gray-900"
            aria-label={String(t("dishDetails.close", "Close"))}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Scrollable Content */}
          <div className="max-h-[90vh] overflow-y-auto sm:max-h-[85vh]">
            {/* Header with Gradient Background */}
            <div className="relative bg-gradient-to-br from-orange-50 via-white to-orange-50/50 px-6 pb-6 pt-8">
              {/* Decorative Elements */}
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-orange-500/5 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-24 w-24 rounded-full bg-orange-500/5 blur-2xl" />

              <div className="relative">
                {/* Title */}
                <h2 className="mb-3 text-3xl font-bold capitalize leading-tight text-gray-900">
                  {dish.name}
                </h2>

                {/* Price Badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 shadow-lg shadow-orange-500/30">
                  <span className="text-2xl font-bold text-white">
                    {currencySymbol}
                    {dish.price?.toFixed(2) ?? "0.00"}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6 px-6 pb-6">
              {/* Description */}
              {dish.description && (
                <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-5">
                  <p className="text-base leading-relaxed text-gray-700">
                    {dish.description}
                  </p>
                </div>
              )}

              {/* Nutritional Information */}
              {hasNutritionData && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-orange-500" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800">
                      {String(
                        t(
                          "dishDetails.nutritionalInfo",
                          "Nutritional Information",
                        ),
                      )}
                    </h3>
                  </div>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {nutritionData.map(
                      (item, index) =>
                        item.value != null && (
                          <div
                            key={index}
                            className="group relative overflow-hidden rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm transition-all hover:border-orange-200 hover:shadow-md"
                          >
                            {/* Decorative background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-orange-50/0 to-orange-50/50 opacity-0 transition-opacity group-hover:opacity-100" />

                            <div className="relative flex flex-col items-center">
                              <span className="text-xl font-bold text-gray-900 sm:text-2xl">
                                {item.value}
                                <span className="text-sm font-medium text-orange-500">
                                  {item.unit}
                                </span>
                              </span>
                              <span className="mt-1.5 text-center text-xs font-medium text-gray-500">
                                {item.label}
                              </span>
                            </div>
                          </div>
                        ),
                    )}
                  </div>
                </div>
              )}

              {/* Ingredients */}
              {hasIngredients && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-1 rounded-full bg-orange-500" />
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-800">
                      {String(t("dishDetails.ingredients", "Ingredients"))}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dish.dishIngredients!.map((ingredient, index) => (
                      <div
                        key={index}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-100 bg-white p-2 shadow-sm transition-all hover:border-orange-100 hover:shadow-md"
                      >
                        {/* Orange Check Icon with background */}
                        <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-orange-600 shadow-sm">
                          <svg
                            className="h-3.5 w-3.5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-xs font-semibold capitalize text-gray-800">
                          {ingredient.ingredientName}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Empty state if no additional info */}
              {!hasNutritionData && !hasIngredients && !dish.description && (
                <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/50 py-12 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                    <svg
                      className="h-6 w-6 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-gray-500">
                    {String(
                      t(
                        "dishDetails.noAdditionalInfo",
                        "No additional information available",
                      ),
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
