"use client";

import React from "react";
import { UserAccountNav } from "./molecules/UserAccountNav";
import { type NavItem } from "./molecules/MainNav";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "~/providers/AuthProvider/AuthProvider";
import { LanguageToggle } from "../LanguageToggle/LanguageToggle";
import { useTranslation } from "react-i18next";
import { TranslatedText } from "../TranslatedText";
import { Fraunces, Urbanist } from "next/font/google";
import { RestoriaQRLogo } from "./molecules/RestoriaQRLogo";
import { cn } from "~/utils/cn";
import { Icons } from "../Icons";
import { MobileNav } from "./molecules/MobileNav";

// Fraunces - Elegant serif font for headings
const fraunces = Fraunces({
  weight: ["400", "500", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-fraunces",
});

// Urbanist - Clean sans-serif font for body text
const urbanist = Urbanist({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-urbanist",
});

const navbarItems: NavItem[] = [
  {
    title: <TranslatedText id="navbar.home"></TranslatedText>,
    href: "/",
  },
  {
    title: <TranslatedText id="navbar.features"></TranslatedText>,
    href: "/#features" as any,
  },
  {
    title: <TranslatedText id="navbar.pricing"></TranslatedText>,
    href: "/#pricing" as any,
  },
  {
    title: <TranslatedText id="navbar.faqs"></TranslatedText>,
    href: "/#faqs" as any,
  },
  {
    title: <TranslatedText id="navbar.contact"></TranslatedText>,
    href: "/#contact" as any,
  },
];

export const Navbar = () => {
  const { user } = useUser();
  const userLoggedIn = !!user;
  const { t } = useTranslation();
  const [showMobileMenu, setShowMobileMenu] = React.useState<boolean>(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");

      // If we're on the homepage, just scroll to the section
      if (pathname === "/") {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
      // If we're on a different page (like dashboard), navigate to homepage with hash
      // Let the default Link behavior handle the navigation
      // The browser will handle scrolling to the anchor after navigation
    }
  };

  return (
    <header
      className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} fixed top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md`}
    >
      <div className="container flex h-20 items-center justify-between py-4">
        {/* Left - Logo */}
        <Link href="/" className="flex items-center">
          <RestoriaQRLogo />
        </Link>

        {/* Center - Navigation Links */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-8 md:flex">
          {navbarItems.map((item, index) => (
            <Link
              key={index}
              href={item.disabled ? ("#" as any) : item.href}
              onClick={(e) => handleClick(e, item.href as string)}
              className={cn(
                "flex items-center text-sm font-medium transition-colors hover:text-[#FF811A]",
                item.href === "/" ? "text-[#1C1C1C]" : "text-[#696969]",
                item.disabled && "cursor-not-allowed opacity-80",
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Right - Actions */}
        <div className="flex items-center gap-4">
          <LanguageToggle />
          {userLoggedIn ? (
            <UserAccountNav />
          ) : (
            <Link
              href="/login"
              className="hidden items-center justify-center rounded-lg border-2 border-[#FF811A] bg-[#FF811A] px-6 py-2 text-sm font-medium text-white transition-all hover:bg-transparent hover:text-[#FF811A] md:inline-flex"
            >
              {t("navbar.login")}
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            className="flex items-center md:hidden"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? <Icons.close /> : <Icons.menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && <MobileNav items={navbarItems} />}
    </header>
  );
};
