"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { Badge } from "~/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "~/components/ui/alert-dialog";
import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert";
import { CalendarX, AlertCircle } from "lucide-react";
import { DashboardHeader } from "../Dashboard/molecules/Header";
import { DashboardShell } from "../Dashboard/molecules/Shell";
import { api } from "~/trpc/react";
import { useToast } from "~/components/ui/use-toast";

// Helper function to format date
function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Helper function to get status badge variant
function getStatusBadgeVariant(
  status: string,
): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "active":
      return "default";
    case "trialing":
      return "secondary";
    case "past_due":
      return "destructive";
    default:
      return "outline";
  }
}

// Helper function to get package name from price ID
function getPackageName(priceId: string | undefined): string {
  if (!priceId) return "Unknown";

  const starterYearlyPriceId = process.env.NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID;
  const proPriceId = process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID;
  const starterMonthlyPriceId =
    process.env.NEXT_PUBLIC_PADDLE_STARTER_MONTHLY_PRICE_ID;
  const proMonthlyPriceId = process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID;

  if (priceId === starterYearlyPriceId || priceId === starterMonthlyPriceId)
    return "Starter";
  if (priceId === proPriceId || priceId === proMonthlyPriceId) return "Pro";

  return "Unknown";
}

export const BillingPage = () => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const {
    data: subscription,
    isLoading,
    refetch,
  } = api.payments.getUserSubscription.useQuery();

  const cancelMutation = api.payments.scheduleCancellation.useMutation({
    onSuccess: () => {
      toast({
        title: t("billing.cancellationScheduled", "Cancellation Scheduled"),
      });
      void refetch();
      setIsDialogOpen(false);
    },
    onError: (error) => {
      toast({
        title: t("notifications.errorTitle", "Error"),
        description:
          error.message ||
          t("notifications.somethingWentWrong", "Something went wrong"),
        variant: "destructive",
      });
    },
  });

  // Get the package name from the first item's price ID
  const packageName = subscription?.items?.[0]?.priceId
    ? getPackageName(subscription.items[0].priceId)
    : "Unknown";

  // Check if cancellation is already scheduled
  const scheduledCancellation =
    subscription?.scheduledChange?.action === "cancel"
      ? subscription.scheduledChange.effectiveAt
      : null;

  const handleScheduleCancellation = () => {
    if (subscription?.id) {
      cancelMutation.mutate({ subscriptionId: subscription.id });
    }
  };

  // Calculate trial days remaining if in trial
  const getTrialInfo = () => {
    if (subscription?.status !== "trialing") return null;

    const endDate = subscription.currentBillingPeriod?.endsAt;
    if (!endDate) return null;

    const now = new Date();
    const trialEnd = new Date(endDate);
    const daysRemaining = Math.ceil(
      (trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
    );

    return {
      daysRemaining: Math.max(0, daysRemaining),
      endDate: trialEnd,
    };
  };

  const trialInfo = getTrialInfo();

  // Get display badge text
  const getStatusBadgeText = () => {
    if (!subscription) return "";
    if (subscription.status === "trialing" && trialInfo) {
      return t("billing.trialDaysRemaining", "{{days}}-Day Trial", {
        days: trialInfo.daysRemaining,
      });
    }
    return (
      subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)
    );
  };

  return (
    <DashboardShell className="flex-1">
      <DashboardHeader
        heading={t("billing.heading", "Billing")}
        text={t(
          "billing.description",
          "Manage your billing information and subscription plan.",
        )}
      />
      <div className="flex justify-start">
        {isLoading ? (
          <Card className="w-full max-w-xl border-border bg-card">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </div>
              <Skeleton className="mt-2 h-4 w-72" />
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-40" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-28" />
                </div>
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Skeleton className="h-9 w-24" />
                <Skeleton className="h-9 w-40" />
              </div>
            </CardContent>
          </Card>
        ) : subscription ? (
          <Card className="w-full max-w-xl border-border bg-card">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg font-semibold">
                    {packageName} {t("billing.plan", "Plan")}
                  </CardTitle>
                  <Badge variant={getStatusBadgeVariant(subscription.status)}>
                    {getStatusBadgeText()}
                  </Badge>
                </div>
              </div>
              <CardDescription className="text-muted-foreground">
                {t(
                  "billing.subscriptionDescription",
                  "Online menu and QR Code for your customers to scan.",
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Scheduled Cancellation Alert */}
              {scheduledCancellation && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>
                    {t(
                      "billing.cancellationScheduledTitle",
                      "Cancellation Scheduled",
                    )}
                  </AlertTitle>
                  <AlertDescription>
                    {t(
                      "billing.cancellationScheduledMessage",
                      "Your subscription is scheduled to be cancelled on {{date}}",
                      {
                        date: formatDate(scheduledCancellation),
                      },
                    )}
                  </AlertDescription>
                </Alert>
              )}

              <div className="grid gap-2 text-sm">
                {subscription.currentBillingPeriod && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {t("billing.currentPeriod", "Current Period")}
                    </span>
                    <span>
                      {formatDate(subscription.currentBillingPeriod.startsAt)} -{" "}
                      {formatDate(subscription.currentBillingPeriod.endsAt)}
                    </span>
                  </div>
                )}
                {subscription.nextBilledAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {t("billing.nextBillingDate", "Next Billing Date")}
                    </span>
                    <span>{formatDate(subscription.nextBilledAt)}</span>
                  </div>
                )}
                {subscription.startedAt && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {t("billing.startedAt", "Member Since")}
                    </span>
                    <span>{formatDate(subscription.startedAt)}</span>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Link href="/#pricing">
                  <Button variant="outline" size="sm">
                    {t("billing.viewPlans", "View Plans")}
                  </Button>
                </Link>

                {/* Schedule Cancellation Button */}
                {!scheduledCancellation && (
                  <AlertDialog
                    open={isDialogOpen}
                    onOpenChange={setIsDialogOpen}
                  >
                    <AlertDialogTrigger asChild>
                      <Button variant="destructive" size="sm">
                        <CalendarX className="mr-2 h-4 w-4" />
                        {t(
                          "billing.scheduleCancellation",
                          "Schedule Cancellation",
                        )}
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          {t(
                            "billing.areYouSureYouWantToCancelSubscription",
                            "Are you sure you want to cancel your subscription?",
                          )}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          {t(
                            "billing.sadToSeeYouGo",
                            "We are sad to see you go :(, if you have any feedback that can help us improve, please write to us at: support@feastqr.com",
                          )}
                          <br />
                          <br />
                          {t(
                            "billing.cancellationNote",
                            "Your subscription will remain active until the end of the current billing period.",
                          )}
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>
                          {t("billing.cancel", "Cancel")}
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={handleScheduleCancellation}
                          disabled={cancelMutation.isLoading}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                          {cancelMutation.isLoading
                            ? t("billing.scheduling", "Scheduling...")
                            : t(
                                "billing.confirmCancellation",
                                "Confirm Cancellation",
                              )}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="w-full max-w-xl border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold">
                {t("billing.noActiveSubscriptions", "No active subscriptions")}
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                {t(
                  "billing.signUpMessage",
                  "Sign up for a subscription to see your subscriptions here.",
                )}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/#pricing">
                <Button variant="secondary" size="sm">
                  {t("billing.viewAll", "View all")}
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardShell>
  );
};

export default BillingPage;
