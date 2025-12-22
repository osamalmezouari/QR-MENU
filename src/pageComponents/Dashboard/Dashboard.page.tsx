"use client";

import { MenuItem } from "./molecules/MenuItem";
import { EmptyPlaceholder } from "~/components/EmptyPlaceholder";
import { DashboardHeader } from "./molecules/Header";
import { DashboardShell } from "./molecules/Shell";
import { api } from "~/trpc/react";
import { LoadingScreen } from "~/components/Loading";
import Link from "next/link";
import { Button } from "~/components/ui/button";
import { useTranslation } from "react-i18next";
import { Alert, AlertDescription } from "~/components/ui/alert";
import { AlertCircle } from "lucide-react";

export function DashboardPage() {
  const { data: menus, isLoading } = api.menus.getMenus.useQuery();
  const { data: limits, isLoading: isLoadingLimits } =
    api.menus.getMenuLimits.useQuery();
  const { t } = useTranslation();

  if (isLoading || isLoadingLimits) return <LoadingScreen />;

  const canCreate = limits?.canCreate ?? false;
  const currentCount = limits?.currentCount ?? 0;
  const maxAllowed = limits?.maxAllowed ?? 0;
  const hasSubscription = maxAllowed > 0;

  return (
    <main className="flex w-full flex-1 flex-col overflow-hidden">
      <DashboardShell>
        <DashboardHeader
          heading={t("dashboard.title")}
          text={t("dashboard.headingText")}
        >
          <div className="flex flex-col items-end gap-2">
            {hasSubscription && maxAllowed < 999 && (
              <span className="text-sm text-muted-foreground">
                {currentCount} / {maxAllowed}{" "}
                {t("dashboard.restaurantsUsed", "restaurants")}
              </span>
            )}
            {canCreate ? (
              <Link href="/menu/create">
                <Button className="w-full" variant="outline">
                  {t("dashboard.createMenu")}
                </Button>
              </Link>
            ) : (
              <Link href="/#pricing">
                <Button className="w-full" variant="secondary">
                  {hasSubscription
                    ? t("dashboard.upgradePlan", "Upgrade Plan")
                    : t("dashboard.subscribeToPlan", "Subscribe to a Plan")}
                </Button>
              </Link>
            )}
          </div>
        </DashboardHeader>

        {!canCreate && hasSubscription && (
          <Alert className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {t(
                "dashboard.limitReached",
                "You've reached your plan's restaurant limit. Upgrade to create more restaurants.",
              )}
            </AlertDescription>
          </Alert>
        )}

        {!hasSubscription && (
          <Alert className="mb-4" variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {t(
                "dashboard.noSubscription",
                "You need an active subscription to create restaurants. Please subscribe to a plan.",
              )}
            </AlertDescription>
          </Alert>
        )}

        <div>
          {menus?.length ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {menus
                .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                .map((menu) => (
                  <MenuItem key={menu.id} menu={menu} />
                ))}
            </div>
          ) : (
            <EmptyPlaceholder>
              <EmptyPlaceholder.Icon name="menu" />
              <EmptyPlaceholder.Title>
                {t("dashboard.noMenusCreated")}
              </EmptyPlaceholder.Title>
              <EmptyPlaceholder.Description>
                {t("dashboard.noMenusCreatedDescription")}
              </EmptyPlaceholder.Description>
              {canCreate ? (
                <Link href="/menu/create">
                  <Button variant="outline">{t("dashboard.createMenu")}</Button>
                </Link>
              ) : (
                <Link href="/#pricing">
                  <Button variant="secondary">
                    {hasSubscription
                      ? t("dashboard.upgradePlan", "Upgrade Plan")
                      : t("dashboard.subscribeToPlan", "Subscribe to a Plan")}
                  </Button>
                </Link>
              )}
            </EmptyPlaceholder>
          )}
        </div>
      </DashboardShell>
    </main>
  );
}
