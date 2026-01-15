"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";
import { DashboardNav, type SidebarNavItem } from "~/components/DashboardNav";
import { Icons } from "~/components/Icons";
import { TranslatedText } from "~/components/TranslatedText";
import { api } from "~/trpc/react";
import { cn } from "~/utils/cn";

const otherNavItems = [
  {
    title: <TranslatedText id="dashboardSidenav.billing" />,
    href: "/dashboard/billing",
    icon: "billing",
  },
  {
    title: <TranslatedText id="dashboardSidenav.transactions" />,
    href: "/dashboard/transactions",
    icon: "receipt",
  },
  {
    title: <TranslatedText id="dashboardSidenav.settings" />,
    href: "/dashboard/settings",
    icon: "settings",
  },
] as const;

export const LayoutView = ({ children }: { children: React.ReactNode }) => {
  const path = usePathname();
  const { slug } = useParams() as { slug: string };
  const [isRestaurantOpen, setIsRestaurantOpen] = useState(true);

  // Fetch restaurant name
  const { data: menuData } = api.menus.getMenuBySlug.useQuery({ slug });
  const restaurantName = menuData?.name || "Restaurant";

  const isRestaurantPage = path.includes("/menu/manage/");

  // Restaurant sub-items with dynamic first item showing restaurant name
  const restaurantSubItems = [
    {
      title: restaurantName,
      href: `/menu/manage/${slug}/restaurant`,
      icon: "menu" as const,
    },
    {
      title: <TranslatedText id="sidebar.menu" />,
      href: `/menu/manage/${slug}/menu`,
      icon: "menuSquare" as const,
    },
    {
      title: <TranslatedText id="sidebar.QRMenu" />,
      href: `/menu/manage/${slug}/qr-menu`,
      icon: "qrcode" as const,
    },
    {
      title: <TranslatedText id="sidebar.edit" />,
      href: `/menu/manage/${slug}/edit`,
      icon: "edit" as const,
    },
  ];

  return (
    <div dir="ltr" className="flex w-full flex-1 flex-col gap-5 md:flex-row">
      <aside className="flex flex-col md:sticky md:top-20 md:w-[200px] md:self-start">
        <nav className="flex w-full grow flex-row flex-wrap gap-2 md:flex-col">
          {/* Restaurants with dropdown */}
          <div className="w-full">
            <button
              onClick={() => setIsRestaurantOpen(!isRestaurantOpen)}
              className={cn(
                "group flex w-full items-center justify-between whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                isRestaurantPage ? "bg-accent" : "transparent",
              )}
            >
              <span className="flex items-center">
                <Icons.menu className="me-2 h-4 w-4 shrink-0" />
                <TranslatedText id="dashboardSidenav.menus" />
              </span>
              <Icons.chevronDown
                className={cn(
                  "h-4 w-4 transition-transform",
                  isRestaurantOpen ? "rotate-180" : "",
                )}
              />
            </button>

            {/* Dropdown items */}
            {isRestaurantOpen && (
              <div className="ms-4 mt-1 flex flex-col gap-1 border-s border-border ps-2">
                {restaurantSubItems.map((item) => {
                  const Icon = Icons[item.icon];
                  const isActive = path === item.href;

                  return (
                    <Link key={item.href} href={item.href}>
                      <span
                        className={cn(
                          "group flex items-center whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                          isActive
                            ? "bg-accent text-accent-foreground"
                            : "transparent",
                        )}
                      >
                        <Icon className="me-2 h-4 w-4 shrink-0" />
                        {item.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Other nav items */}
          <DashboardNav items={otherNavItems} />
        </nav>
      </aside>
      <div dir="auto" className="flex flex-1 items-center justify-center">
        {children}
      </div>
    </div>
  );
};
