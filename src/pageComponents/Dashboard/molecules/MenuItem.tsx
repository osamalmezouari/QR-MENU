"use client";

import { MenuOperations } from "./MenuOperations";
import Link from "next/link";
import { type Menus } from "@prisma/client";
import Image from "next/image";
import { Icons } from "~/components/Icons";

interface MenuItemProps {
  menu: Menus;
}

export function MenuItem({ menu }: MenuItemProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-[#FF811A]/10">
      {/* Background Image / Cover */}
      <div className="relative h-24 w-full bg-gradient-to-r from-[#FF811A]/20 via-[#FF811A]/10 to-[#FFB366]/20">
        {menu.backgroundImageUrl ? (
          <Image
            src={menu.backgroundImageUrl}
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
      <div className="absolute left-1/2 top-12 -translate-x-1/2">
        <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-white bg-white shadow-lg">
          {menu.logoImageUrl ? (
            <Image
              src={menu.logoImageUrl}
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
      <div className="absolute right-3 top-3 z-10">
        <div className="rounded-full bg-white/90 p-1 backdrop-blur-sm shadow-sm">
          <MenuOperations menuId={menu.id} />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-5 pt-16 text-center">
        <Link href={`/menu/manage/${menu.slug}/restaurant`} className="block">
          <h3 className="font-fraunces text-lg font-semibold text-[#1C1C1C] transition-colors group-hover:text-[#FF811A]">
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
        </Link>

        {/* Status Badge */}
        <div className="mt-4 flex justify-center">
          {menu.isPublished ? (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Published
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Draft
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
