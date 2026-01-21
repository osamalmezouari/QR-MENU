"use client";

import { MenuOperations } from "./MenuOperations";
import Link from "next/link";
import { type Menus } from "@prisma/client";
import Image from "next/image";
import { Icons } from "~/components/Icons";
import { useTranslation } from "react-i18next";
import { getImageUrl } from "~/utils/imageUrl";

interface MenuItemProps {
  menu: Menus;
}

export function MenuItem({ menu }: MenuItemProps) {
  const { t } = useTranslation();

  return (
    <Link
      href={`/menu/manage/${menu.slug}/restaurant`}
      className="group relative block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-[0_2px_20px_-4px_rgba(0,0,0,0.1)] transition-all duration-300 hover:shadow-[0_4px_30px_-4px_rgba(255,129,26,0.2)]"
    >
      {/* Background Image / Cover */}
      <div className="relative h-32 w-full bg-gradient-to-r from-[#FF811A]/20 via-[#FF811A]/10 to-[#FFB366]/20">
        {getImageUrl(menu.backgroundImageUrl) ? (
          <Image
            src={getImageUrl(menu.backgroundImageUrl)!}
            fill
            alt="Menu background"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF811A] via-[#FF9A4D] to-[#FFB366] opacity-80" />
        )}
        {/* Overlay gradient for better contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* Avatar / Logo */}
      <div className="absolute left-1/2 top-16 -translate-x-1/2">
        <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-lg">
          {getImageUrl(menu.logoImageUrl) ? (
            <Image
              src={getImageUrl(menu.logoImageUrl)!}
              fill
              alt={`${menu.name} logo`}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#FF811A] to-[#FFB366]">
              <Icons.menu className="h-10 w-10 text-white" />
            </div>
          )}
        </div>
      </div>

      {/* Menu Operations Button - Top Right */}
      <div
        className="absolute right-3 top-3 z-10"
        onClick={(e) => e.preventDefault()}
      >
        <div className="rounded-full bg-white/90 p-1 shadow-sm backdrop-blur-sm">
          <MenuOperations menuId={menu.id} menuSlug={menu.slug} />
        </div>
      </div>

      {/* Status Badge - Bottom Left */}
      <div className="absolute bottom-3 left-3 z-10">
        {menu.isPublished ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            {t("menuCard.published")}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
            {t("menuCard.notPublished")}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="px-4 pb-16 pt-16 text-center">
        <h3 className="font-fraunces text-lg font-semibold capitalize text-[#1C1C1C] transition-colors group-hover:text-[#FF811A]">
          {menu.name}
        </h3>
        {menu.address && (
          <p className="mt-1 flex items-center justify-center gap-1 text-sm text-[#696969]">
            <Icons.map className="h-3.5 w-3.5" />
            {menu.address}
          </p>
        )}
        {menu.city && (
          <p className="mt-0.5 text-xs text-[#999999]">{menu.city}</p>
        )}
      </div>
    </Link>
  );
}
