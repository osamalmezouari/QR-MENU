import { PlanComparisonCards } from "./molecules/PlanComparisonCards";
import { SubscriptionActions } from "./molecules/SubscriptionActions";
import { BillingHistory } from "./molecules/BillingHistory";
import { DashboardHeader } from "../Dashboard/molecules/Header";
import { DashboardShell } from "../Dashboard/molecules/Shell";
import { useServerTranslation } from "~/i18n";

export const BillingPage = async () => {
  const { t } = await useServerTranslation();

  return (
    <DashboardShell>
      <DashboardHeader
        heading={t("billing.heading")}
        text={t("billing.description")}
      />
      <div className="space-y-8">
        <SubscriptionActions />
        <BillingHistory />
        <PlanComparisonCards />
      </div>
    </DashboardShell>
  );
};
