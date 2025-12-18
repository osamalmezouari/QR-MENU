"use client";

import { api } from "~/trpc/react";
import { useUserSubscription } from "~/shared/hooks/useUserSubscription";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import {
  CreditCard,
  Pause,
  Play,
  XCircle,
  Calendar,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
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

export function SubscriptionActions() {
  const { t } = useTranslation();
  const { subscriptionData, isSubscribed } = useUserSubscription();
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const pauseSubscription = api.payments.pauseSubscription.useMutation();
  const resumeSubscription = api.payments.resumeSubscription.useMutation();
  const cancelSubscription = api.payments.cancelSubscription.useMutation();
  const cancelTrial = api.payments.cancelTrial.useMutation();
  const { data: customerPortalUrl } =
    api.payments.getCustomerPortalUrl.useQuery(undefined, {
      enabled: isSubscribed,
    });

  if (!isSubscribed) {
    return null;
  }

  const status = subscriptionData?.status;
  const isPaused = status === "paused";
  const isCancelled = status === "cancelled";
  const renewsAt = subscriptionData?.renewsAt;
  const endsAt = subscriptionData?.endsAt;
  const pausedAt = subscriptionData?.pausedAt;

  const handlePause = async () => {
    setIsLoading("pause");
    try {
      await pauseSubscription.mutateAsync();
      window.location.reload();
    } catch (error) {
      console.error("Pause error:", error);
    } finally {
      setIsLoading(null);
    }
  };

  const handleResume = async () => {
    setIsLoading("resume");
    try {
      await resumeSubscription.mutateAsync();
      window.location.reload();
    } catch (error) {
      console.error("Resume error:", error);
    } finally {
      setIsLoading(null);
    }
  };

  const handleCancel = async () => {
    setIsLoading("cancel");
    try {
      await cancelSubscription.mutateAsync();
      window.location.reload();
    } catch (error) {
      console.error("Cancel error:", error);
    } finally {
      setIsLoading(null);
    }
  };

  // TEST ONLY: Cancel trial directly
  const handleCancelTrial = async () => {
    setIsLoading("cancelTrial");
    try {
      await cancelTrial.mutateAsync();
      window.location.reload();
    } catch (error) {
      console.error("Cancel trial error:", error);
    } finally {
      setIsLoading(null);
    }
  };

  const handleUpdatePayment = () => {
    if (customerPortalUrl) {
      window.open(customerPortalUrl, "_blank");
    }
  };

  const formatDate = (date: Date | null | undefined) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusBadge = () => {
    if (isCancelled) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-800">
          <XCircle className="h-3 w-3" />
          Cancelled
        </span>
      );
    }
    if (isPaused) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
          <Pause className="h-3 w-3" />
          Paused
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
        <CheckCircle2 className="h-3 w-3" />
        Active
      </span>
    );
  };

  return (
    <div className="mb-8 rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-900">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {t("billing.subscriptionStatus", "Subscription Status")}
        </h3>
        {getStatusBadge()}
      </div>

      {/* Subscription Info */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
          <Calendar className="h-5 w-5 text-gray-500" />
          <div>
            <p className="text-xs text-gray-500">
              {isCancelled
                ? "Ends On"
                : isPaused
                ? "Paused Since"
                : "Renews On"}
            </p>
            <p className="font-medium">
              {isPaused
                ? formatDate(pausedAt)
                : isCancelled
                ? formatDate(endsAt)
                : formatDate(renewsAt)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
          <CreditCard className="h-5 w-5 text-gray-500" />
          <div>
            <p className="text-xs text-gray-500">Current Plan</p>
            <p className="font-medium capitalize">
              {subscriptionData?.planType || "Starter"}
            </p>
          </div>
        </div>

        {isCancelled && endsAt && (
          <div className="flex items-center gap-3 rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <div>
              <p className="text-xs text-red-600 dark:text-red-400">
                Access Until
              </p>
              <p className="font-medium text-red-700 dark:text-red-300">
                {formatDate(endsAt)}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      {!isCancelled && (
        <div className="flex flex-wrap gap-3">
          {/* Update Payment Method */}
          <Button
            variant="outline"
            onClick={handleUpdatePayment}
            disabled={!customerPortalUrl}
            className="flex items-center gap-2"
          >
            <CreditCard className="h-4 w-4" />
            {t("billing.updatePayment", "Update Payment")}
          </Button>

          {/* Pause/Resume */}
          {isPaused ? (
            <Button
              variant="outline"
              onClick={handleResume}
              disabled={isLoading !== null}
              className="flex items-center gap-2"
            >
              {isLoading === "resume" ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Resuming...
                </span>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  {t("billing.resumeSubscription", "Resume Subscription")}
                </>
              )}
            </Button>
          ) : (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  disabled={isLoading !== null}
                  className="flex items-center gap-2"
                >
                  <Pause className="h-4 w-4" />
                  {t("billing.pauseSubscription", "Pause Subscription")}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Pause Subscription?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your subscription will be paused at the end of your current
                    billing period. You can resume anytime to continue where you
                    left off.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handlePause}
                    disabled={isLoading === "pause"}
                  >
                    {isLoading === "pause"
                      ? "Pausing..."
                      : "Pause Subscription"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}

          {/* Cancel */}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                disabled={isLoading !== null}
                className="flex items-center gap-2"
              >
                <XCircle className="h-4 w-4" />
                {t("billing.cancelSubscription", "Cancel Subscription")}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Cancel Subscription?</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to cancel your subscription? You&apos;ll
                  continue to have access until the end of your billing period,
                  after which your account will be downgraded.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep Subscription</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleCancel}
                  disabled={isLoading === "cancel"}
                  className="bg-red-600 hover:bg-red-700"
                >
                  {isLoading === "cancel" ? "Cancelling..." : "Yes, Cancel"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          {/* TEST ONLY: Cancel Trial */}
          <Button
            variant="outline"
            onClick={handleCancelTrial}
            disabled={isLoading !== null}
            className="flex items-center gap-2 border-orange-500 text-orange-500 hover:bg-orange-50 hover:text-orange-600"
          >
            {isLoading === "cancelTrial" ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Cancelling...
              </span>
            ) : (
              <>
                <XCircle className="h-4 w-4" />
                🧪 Cancel Trial (Test)
              </>
            )}
          </Button>
        </div>
      )}

      {isCancelled && (
        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 dark:border-yellow-800 dark:bg-yellow-900/20">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            Your subscription has been cancelled. You can continue using the
            service until {formatDate(endsAt)}. Want to continue?{" "}
            <button className="font-medium underline" onClick={handleResume}>
              Reactivate now
            </button>
          </p>
        </div>
      )}
    </div>
  );
}
