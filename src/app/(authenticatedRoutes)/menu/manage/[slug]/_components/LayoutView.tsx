"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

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

  // Fetch restaurant name
  const { data: menuData } = api.menus.getMenuBySlug.useQuery({ slug });
  const restaurantName = menuData?.name || "Restaurant";

  const isRestaurantPage = path === `/menu/manage/${slug}/restaurant`;
  const isMenuPage = path === `/menu/manage/${slug}/menu`;
  const isSidebarHidden = isRestaurantPage || isMenuPage;

  // Get current page name for breadcrumb
  const getCurrentPageName = () => {
    if (path.endsWith("/restaurant"))
      return <TranslatedText id="sidebar.overview" />;
    if (path.endsWith("/menu"))
      return <TranslatedText id="sidebar.menuEditor" />;
    if (path.endsWith("/edit")) return <TranslatedText id="sidebar.settings" />;
    if (path.endsWith("/qr-menu"))
      return <TranslatedText id="sidebar.QRMenu" />;
    return restaurantName;
  };

  return (
    <div dir="ltr" className="flex w-full flex-1 flex-col gap-5">
      {/* Breadcrumb Navigation - Hide on Restaurant Overview */}
      <div className="flex items-center gap-2 border-b pb-4">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Icons.arrowLeft className="h-4 w-4" />
          <TranslatedText id="sidebar.backToDashboard" />
        </Link>
        <Icons.chevronRight className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">{restaurantName}</span>
        
        {/* Only show current page name if Sidebar is VISIBLE */}
        {!isSidebarHidden && (
          <>
            <Icons.chevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {getCurrentPageName()}
            </span>
          </>
        )}
      </div>

      <div className="flex flex-col gap-5 md:flex-row">
        {!isSidebarHidden && (
          <aside className="flex flex-col md:sticky md:top-20 md:w-[200px] md:self-start">
            <nav className="flex w-full grow flex-row flex-wrap gap-2 md:flex-col">
              {/* Restaurant Navigation */}
              <div className="w-full">
                <Link href={`/menu/manage/${slug}/restaurant`}>
                  <span
                    className={cn(
                      "group flex w-full items-center whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                      isRestaurantPage ? "bg-accent" : "transparent",
                    )}
                  >
                    <Icons.store className="me-2 h-4 w-4 shrink-0" />
                    {restaurantName}
                  </span>
                </Link>
              </div>

              {/* Other nav items */}
              <DashboardNav items={otherNavItems} />
            </nav>
          </aside>
        )}
        <div dir="auto" className="flex flex-1 items-center justify-center">
          {children}
        </div>
      </div>
    </div>
  );
};
