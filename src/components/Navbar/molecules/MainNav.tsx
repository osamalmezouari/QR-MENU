"use client";

import React from "react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { cn } from "~/utils/cn";
import { Icons } from "~/components/Icons";
import { MobileNav } from "./MobileNav";
import { type Route } from "next";
import { RestoriaQRLogo } from "./RestoriaQRLogo";

export type NavItem = {
  title: string | React.ReactNode;
  href: Route<string>;
  disabled?: boolean;
  mobileOnly?: boolean;
};

interface MainNavProps {
  items?: NavItem[];
  children?: React.ReactNode;
}

export function MainNav({ items, children }: MainNavProps) {
  const segment = useSelectedLayoutSegment();
  const [showMobileMenu, setShowMobileMenu] = React.useState<boolean>(false);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      const id = href.replace("/#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="flex gap-6 md:gap-10">
      <Link href="/" className="hidden items-center space-x-2 md:flex">
        <RestoriaQRLogo />
      </Link>
      {items?.length ? (
        <nav className="hidden gap-8 md:flex">
          {items?.map((item, index) => (
            <Link
              key={index}
              href={item.disabled ? ("#" as Route) : item.href}
              onClick={(e) => handleClick(e, item.href as string)}
              className={cn(
                "flex items-center text-sm font-medium transition-colors hover:text-[#FF811A]",
                item.href.startsWith(`/${segment || ""}`) &&
                  !item.href.includes("#")
                  ? "text-[#1C1C1C]"
                  : "text-[#696969]",
                item.disabled && "cursor-not-allowed opacity-80",
                item.mobileOnly && "md:hidden",
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>
      ) : null}
      <button
        className="flex items-center space-x-2 md:hidden"
        onClick={() => setShowMobileMenu(!showMobileMenu)}
      >
        {showMobileMenu ? <Icons.close /> : <Icons.menu />}
        <span className="font-bold text-[#1C1C1C]">Restoria QR</span>
      </button>
      {showMobileMenu && items && (
        <MobileNav items={items}>{children}</MobileNav>
      )}
    </div>
  );
}
