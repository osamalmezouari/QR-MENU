"use client";

import Image from "next/image";
import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { type FullMenuOutput, parseDishes } from "~/utils/parseDishes";
import { getDefaultLanguage } from "~/utils/getDefaultLanguage";
import { getCategoryTranslations } from "~/utils/categoriesUtils";
import { MenuLanguagesSelector } from "~/components/LanguagesSelector/LanguagesSelector";
import { DishCard } from "./DishCard";
import { SocialLinksRow } from "./SocialLinksRow";
import { CategoryTabs } from "./CategoryTabs";
import { ShareDialog } from "./ShareDialog";
import { EditableImage } from "../EditableImage/EditableImage";
import { getImageUrl } from "~/utils/imageUrl";

export const RestaurantProfileView = ({
  menu,
  onBackgroundUpdate,
  onLogoUpdate,
  isEditing = false,
}: {
  menu: FullMenuOutput;
  onBackgroundUpdate?: (file: Blob) => Promise<void>;
  onLogoUpdate?: (file: Blob) => Promise<void>;
  isEditing?: boolean;
}) => {
  const { t, i18n } = useTranslation();
  const defaultLanguage = getDefaultLanguage(menu.menuLanguages);
  const [isShareDialogOpen, setIsShareDialogOpen] = useState(false);
  const [loadingBg, setLoadingBg] = useState(false);
  const [loadingLogo, setLoadingLogo] = useState(false);

  // Try to match website language with menu languages
  const getInitialLanguage = () => {
    const websiteLanguage = i18n.language?.split("-")[0] || "en"; // Get base language code (e.g., 'en' from 'en-US')

    // Try to find a matching language in the menu
    const matchingLanguage = menu.menuLanguages.find(
      (lang) =>
        lang.languages.isoCode.toLowerCase() === websiteLanguage.toLowerCase(),
    );

    if (matchingLanguage) {
      return matchingLanguage.languageId;
    }

    // Fallback to English if available
    const englishLanguage = menu.menuLanguages.find(
      (lang) => lang.languages.isoCode.toLowerCase() === "en",
    );

    if (englishLanguage) {
      return englishLanguage.languageId;
    }

    // Final fallback: use menu's default language
    return defaultLanguage.languageId;
  };

  const [selectedLanguage, setSelectedLanguage] = useState<string>(
    getInitialLanguage(),
  );
  const hasMultipleLanguages = menu.menuLanguages.length > 1;
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null,
  );

  const parsedDishes = parseDishes(
    menu,
    selectedLanguage,
    true, // filterHidden
  );

  // Get all dishes across categories
  const allDishes = useMemo(() => {
    return parsedDishes.flatMap(({ category, dishes }) =>
      dishes.map((dish) => ({
        ...dish,
        categoryId: category?.id || null,
        categoryName: category?.name || "",
      })),
    );
  }, [parsedDishes]);

  // Filter dishes by selected category
  const filteredDishes = useMemo(() => {
    if (!selectedCategoryId) return allDishes;
    return allDishes.filter((dish) => dish.categoryId === selectedCategoryId);
  }, [allDishes, selectedCategoryId]);

  // Get categories with counts
  const categoriesWithCounts = useMemo(() => {
    return parsedDishes
      .filter(({ category, dishes }) => category && dishes.length > 0)
      .map(({ category, dishes }) => ({
        id: category!.id,
        name: getCategoryTranslations({
          category: category!,
          languageId: selectedLanguage,
        }),
        count: dishes.length,
      }));
  }, [parsedDishes, selectedLanguage]);

  const totalDishCount = allDishes.length;

  const handleShare = () => {
    setIsShareDialogOpen(true);
  };

  const handleBackgroundUpdate = async (file: Blob) => {
    if (onBackgroundUpdate) {
      setLoadingBg(true);
      try {
        await onBackgroundUpdate(file);
      } finally {
        setLoadingBg(false);
      }
    }
  };

  const handleLogoUpdate = async (file: Blob) => {
    if (onLogoUpdate) {
      setLoadingLogo(true);
      try {
        await onLogoUpdate(file);
      } finally {
        setLoadingLogo(false);
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-white">
      {/* Morning Haze Background */}

      {/* Cover Image Section */}
      <div className="relative h-[200px] w-full md:h-[280px]">
        <EditableImage
          onImageSelected={handleBackgroundUpdate}
          aspectRatio={2.5}
          isEditing={isEditing && !!onBackgroundUpdate}
          loading={loadingBg}
        >
          {getImageUrl(menu.backgroundImageUrl) ? (
            <Image
              src={getImageUrl(menu.backgroundImageUrl)!}
              fill
              alt="Restaurant cover"
              className="object-cover"
              priority
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-r from-slate-700 to-slate-800" />
          )}
        </EditableImage>
      </div>

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        {/* Mobile Layout: Logo centered, then Name + Address below */}
        <div className="flex flex-col items-center text-center md:hidden">
          {/* Profile Picture - Overlapping cover */}
          <div className="relative -mt-16 h-[120px] w-[120px] overflow-hidden rounded-full border-4 border-white bg-white">
            <EditableImage
              onImageSelected={handleLogoUpdate}
              aspectRatio={1}
              circleCrop
              isEditing={isEditing && !!onLogoUpdate}
              loading={loadingLogo}
              className="rounded-full"
            >
              {getImageUrl(menu.logoImageUrl) ? (
                <Image
                  src={getImageUrl(menu.logoImageUrl)!}
                  fill
                  alt={menu.name}
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600">
                  <span className="text-4xl font-bold text-white">
                    {menu.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </EditableImage>
          </div>

          {/* Restaurant Name */}
          <h1 className="mt-4 text-2xl font-bold text-gray-900">{menu.name}</h1>

          {/* Welcome Message */}
          <p className="mt-1 text-sm text-gray-500">
            {t(
              "restaurantProfile.welcomeMessage",
              "Welcome to our restaurant! Explore our delicious menu.",
            )}
          </p>

          {/* Location with icon */}
          <div className="mt-2 flex items-center gap-1 text-gray-400">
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
                d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
              />
            </svg>
            <span className="text-sm">
              {menu.address}, {menu.city}
            </span>
          </div>

          {/* Open/Closed Status Badge + Hours + Delivery */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {/* Open/Closed Badge */}
            {menu.businessHours &&
              menu.businessHours.length > 0 &&
              (() => {
                const now = new Date();
                const today = now.getDay();
                const todayHours = menu.businessHours.find(
                  (h) => h.dayOfWeek === today,
                );

                if (!todayHours) return null;

                // Check if currently open
                let isOpen = false;
                if (
                  !todayHours.isClosed &&
                  todayHours.openTime &&
                  todayHours.closeTime
                ) {
                  const currentTime = now.getHours() * 60 + now.getMinutes();
                  const [openH, openM] = todayHours.openTime
                    .split(":")
                    .map(Number);
                  const [closeH, closeM] = todayHours.closeTime
                    .split(":")
                    .map(Number);
                  const openMinutes = (openH ?? 0) * 60 + (openM ?? 0);
                  const closeMinutes = (closeH ?? 0) * 60 + (closeM ?? 0);
                  isOpen =
                    currentTime >= openMinutes && currentTime < closeMinutes;
                }

                return (
                  <>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        isOpen
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {isOpen
                        ? t("restaurantProfile.open", "Open")
                        : t("restaurantProfile.closed", "Closed")}
                    </span>
                    {/* Hours */}
                    {!todayHours.isClosed && (
                      <span className="text-sm text-gray-500">
                        {todayHours.openTime} - {todayHours.closeTime}
                      </span>
                    )}
                  </>
                );
              })()}

            {/* Delivery Price */}
            {menu.deliveryPrice != null && menu.deliveryPrice > 0 && (
              <span className="flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V11.25c0-2.419-1.26-4.566-3.186-5.787l-.407-.248a5.625 5.625 0 00-5.632-.135L12.75 5.625V5.25a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75v.375L4.5 5.25a.75.75 0 00-.75.75V9M3.75 9h4.5m-4.5 0L3 11.25m4.5-2.25V9m0 0h4.5m1.125 9.75v-4.5H15m0 0l-.6-3m.6 3h1.5m-1.5 0h-3"
                  />
                </svg>
                {menu.currencySymbol}
                {menu.deliveryPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Action Buttons - Mobile (Language, Social Links, Share) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <MenuLanguagesSelector
              menuLanguages={menu.menuLanguages}
              selectedLanguageId={selectedLanguage}
              onSelectedLanguageChange={setSelectedLanguage}
            />
            {/* Social Links inline */}
            <SocialLinksRow
              websiteUrl={null}
              instagramUrl={menu.instagramUrl}
              googleReviewUrl={menu.googleReviewUrl}
              facebookUrl={menu.facebookUrl}
            />
            {/* Share button - last */}
            <button
              onClick={handleShare}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700"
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
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop Layout: Original layout with logo left */}
        <div className="hidden md:block">
          {/* Profile Picture - Overlapping cover */}
          <div className="relative -mt-20 mb-4">
            <div className="relative h-[160px] w-[160px] overflow-hidden rounded-full border-4 border-white bg-white">
              <EditableImage
                onImageSelected={handleLogoUpdate}
                aspectRatio={1}
                circleCrop
                isEditing={isEditing && !!onLogoUpdate}
                loading={loadingLogo}
                className="rounded-full"
              >
                {getImageUrl(menu.logoImageUrl) ? (
                  <Image
                    src={getImageUrl(menu.logoImageUrl)!}
                    fill
                    alt={menu.name}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600">
                    <span className="text-5xl font-bold text-white">
                      {menu.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </EditableImage>
            </div>
          </div>

          {/* Name Row with Share Button */}
          <div className="flex items-start justify-between">
            <div>
              {/* Restaurant Name */}
              <h1 className="text-3xl font-bold text-gray-900">{menu.name}</h1>
              {/* Subtitle - Address/City */}
              <p className="mt-1 text-base text-gray-500">
                {menu.address}, {menu.city}
              </p>
              {/* Open/Closed Badge + Hours + Delivery */}
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {menu.businessHours &&
                  menu.businessHours.length > 0 &&
                  (() => {
                    const now = new Date();
                    const today = now.getDay();
                    const todayHours = menu.businessHours.find(
                      (h) => h.dayOfWeek === today,
                    );

                    if (!todayHours) return null;

                    let isOpen = false;
                    if (
                      !todayHours.isClosed &&
                      todayHours.openTime &&
                      todayHours.closeTime
                    ) {
                      const currentTime =
                        now.getHours() * 60 + now.getMinutes();
                      const [openH, openM] = todayHours.openTime
                        .split(":")
                        .map(Number);
                      const [closeH, closeM] = todayHours.closeTime
                        .split(":")
                        .map(Number);
                      const openMinutes = (openH ?? 0) * 60 + (openM ?? 0);
                      const closeMinutes = (closeH ?? 0) * 60 + (closeM ?? 0);
                      isOpen =
                        currentTime >= openMinutes &&
                        currentTime < closeMinutes;
                    }

                    return (
                      <>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isOpen
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {isOpen
                            ? t("restaurantProfile.open", "Open")
                            : t("restaurantProfile.closed", "Closed")}
                        </span>
                        {!todayHours.isClosed && (
                          <span className="text-sm text-gray-500">
                            {todayHours.openTime} - {todayHours.closeTime}
                          </span>
                        )}
                      </>
                    );
                  })()}
                {menu.deliveryPrice != null && menu.deliveryPrice > 0 && (
                  <span className="flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V11.25c0-2.419-1.26-4.566-3.186-5.787l-.407-.248a5.625 5.625 0 00-5.632-.135L12.75 5.625V5.25a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75v.375L4.5 5.25a.75.75 0 00-.75.75V9M3.75 9h4.5m-4.5 0L3 11.25m4.5-2.25V9m0 0h4.5m1.125 9.75v-4.5H15m0 0l-.6-3m.6 3h1.5m-1.5 0h-3"
                      />
                    </svg>
                    {menu.currencySymbol}
                    {menu.deliveryPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <MenuLanguagesSelector
                menuLanguages={menu.menuLanguages}
                selectedLanguageId={selectedLanguage}
                onSelectedLanguageChange={setSelectedLanguage}
              />
              {/* Social Links */}
              <SocialLinksRow
                websiteUrl={null}
                instagramUrl={menu.instagramUrl}
                googleReviewUrl={menu.googleReviewUrl}
                facebookUrl={menu.facebookUrl}
              />
              <button
                onClick={handleShare}
                className="flex items-center justify-center rounded-full border border-gray-200 bg-white p-2.5 text-gray-700 transition-colors hover:bg-gray-50"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 border-b border-gray-100">
          <CategoryTabs
            categories={categoriesWithCounts}
            selectedCategoryId={selectedCategoryId}
            onCategorySelect={setSelectedCategoryId}
            totalCount={totalDishCount}
          />
        </div>

        {/* Dishes Section */}
        <div className="py-8">
          <div className="grid grid-cols-2 justify-items-center gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {/* Duplicated for testing - remove this later */}
            {[
              ...filteredDishes,
              ...filteredDishes,
              ...filteredDishes,
              ...filteredDishes,
            ].map((dish, index) => (
              <DishCard
                key={`${dish.id}-${index}`}
                dish={dish}
                restaurantName={menu.name}
                restaurantLogo={menu.logoImageUrl}
                currencySymbol={menu.currencySymbol}
              />
            ))}
          </div>

          {filteredDishes.length === 0 && (
            <div className="flex h-48 items-center justify-center">
              <p className="text-muted-foreground">
                {t(
                  "restaurantProfile.noDishes",
                  "No dishes available in this category.",
                )}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Share Dialog */}
      <ShareDialog
        isOpen={isShareDialogOpen}
        onClose={() => setIsShareDialogOpen(false)}
        title={menu.name}
        url={typeof window !== "undefined" ? window.location.href : ""}
      />
    </div>
  );
};
