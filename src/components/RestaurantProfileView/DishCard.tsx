"use client";

import Image from "next/image";
import { useState } from "react";
import { DishDetailsDialog } from "./DishDetailsDialog";
import { getImageUrl } from "~/utils/imageUrl";

interface DishCardProps {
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
    isNew?: boolean;
  };
  restaurantName: string;
  restaurantLogo: string | null;
  currencySymbol: string;
}

export const DishCard = ({ dish, currencySymbol }: DishCardProps) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div className="flex w-full min-w-[180px] max-w-[300px] flex-col overflow-hidden rounded-xl bg-white">
        {/* Image Container */}
        <div className="relative h-[200px] w-full overflow-hidden rounded-xl bg-gray-100">
          {getImageUrl(dish.pictureUrl) ? (
            <Image
              src={getImageUrl(dish.pictureUrl)!}
              fill
              alt={dish.name}
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-100">
              <svg
                className="h-12 w-12 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex flex-1 flex-col px-1 py-3">
          {/* Name */}
          <h3 className="text-base font-semibold capitalize text-gray-900">
            {dish.name}
          </h3>

          {/* Description */}
          {dish.description && (
            <p className="mt-0.5 line-clamp-1 text-sm text-gray-400">
              {dish.description}
            </p>
          )}

          {/* Price Row with View Button */}
          <div className="mt-2 flex items-center justify-between">
            <p className="text-base font-semibold text-orange-500">
              {currencySymbol}
              {dish.price?.toFixed(2) ?? "0.00"}
            </p>

            {/* View/Eye Button */}
            <button
              onClick={() => setShowDetails(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-400 transition-colors hover:border-gray-300 hover:text-gray-600"
              aria-label="View dish details"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Dish Details Dialog */}
      <DishDetailsDialog
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        dish={dish}
        currencySymbol={currencySymbol}
      />
    </>
  );
};
