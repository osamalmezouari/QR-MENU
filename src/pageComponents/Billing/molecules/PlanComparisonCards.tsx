"use client";

import React, { useState } from "react";
import { Icons } from "~/components/Icons";
import { api } from "~/trpc/react";
import { useUserSubscription } from "~/shared/hooks/useUserSubscription";
import { useTranslation } from "react-i18next";
import { Fraunces } from "next/font/google";
import { useUser } from "~/providers/AuthProvider/AuthProvider";
import { useToast } from "~/components/ui/use-toast";
import {
  openPaddleCheckout,
  getPaddlePriceId,
} from "~/providers/PaddleProvider";

// Fraunces - Elegant serif font for headings
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
});

export function PlanComparisonCards() {
  const { t } = useTranslation();
  const { subscriptionData, isSubscribed } = useUserSubscription();
  const { user } = useUser();
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const { toast } = useToast();

  const updatePlan = api.payments.updateSubscriptionPlan.useMutation();

  const currentPlan = subscriptionData?.planType || "starter";

  const pricingOptions = [
    {
      name: t("landingPage.newPricing.starter.name"),
      subtitle: t("landingPage.newPricing.starter.subtitle"),
      originalPrice: t("landingPage.newPricing.starter.originalPrice"),
      price: t("landingPage.newPricing.starter.price"),
      period: t("landingPage.newPricing.starter.period"),
      description: t("landingPage.newPricing.starter.description"),
      features: [
        t("landingPage.newPricing.starter.feature1"),
        t("landingPage.newPricing.starter.feature2"),
        t("landingPage.newPricing.starter.feature3"),
        t("landingPage.newPricing.starter.feature4"),
        t("landingPage.newPricing.starter.feature5"),
        t("landingPage.newPricing.starter.feature6"),
        t("landingPage.newPricing.starter.feature7"),
      ],
      featured: false,
      buttonStyle: "outline",
      discount: "30%",
      packageType: "starter" as const,
      isBusiness: false,
      hasTrial: true, // Only Starter has free trial
    },
    {
      name: t("landingPage.newPricing.pro.name"),
      subtitle: t("landingPage.newPricing.pro.subtitle"),
      originalPrice: t("landingPage.newPricing.pro.originalPrice"),
      price: t("landingPage.newPricing.pro.price"),
      period: t("landingPage.newPricing.pro.period"),
      description: t("landingPage.newPricing.pro.description"),
      features: [
        t("landingPage.newPricing.pro.feature1"),
        t("landingPage.newPricing.pro.feature2"),
        t("landingPage.newPricing.pro.feature3"),
        t("landingPage.newPricing.pro.feature4"),
        t("landingPage.newPricing.pro.feature5"),
        t("landingPage.newPricing.pro.feature6"),
        t("landingPage.newPricing.pro.feature7"),
      ],
      featured: true,
      buttonStyle: "primary",
      discount: "30%",
      packageType: "pro" as const,
      isBusiness: false,
      hasTrial: false,
    },
    {
      name: t("landingPage.newPricing.business.name"),
      subtitle: t("landingPage.newPricing.business.subtitle"),
      originalPrice: "",
      price: t("landingPage.newPricing.business.price"),
      period: t("landingPage.newPricing.business.period"),
      description: t("landingPage.newPricing.business.description"),
      features: [
        t("landingPage.newPricing.business.feature1"),
        t("landingPage.newPricing.business.feature2"),
        t("landingPage.newPricing.business.feature3"),
        t("landingPage.newPricing.business.feature4"),
        t("landingPage.newPricing.business.feature5"),
        t("landingPage.newPricing.business.feature6"),
        t("landingPage.newPricing.business.feature7"),
      ],
      featured: false,
      buttonStyle: "outline",
      discount: "",
      packageType: "business" as const,
      isBusiness: true,
      hasTrial: false,
    },
  ];

  const handleSelectPlan = async (option: (typeof pricingOptions)[0]) => {
    if (option.isBusiness) {
      window.location.href = "mailto:support@feastqr.com";
      return;
    }

    // Check if user is on trial - can't upgrade during trial
    const isOnTrial =
      subscriptionData?.status === "on_trial" ||
      subscriptionData?.status === "trialing";
    if (isSubscribed && isOnTrial && option.packageType !== currentPlan) {
      toast({
        title: t("billing.trialRestriction", "Trial Period Active"),
        description: t(
          "billing.cannotChangePlanDuringTrial",
          "Cannot change plan during trial period. Please wait until your trial ends or contact support.",
        ),
        variant: "destructive",
      });
      return;
    }

    setIsLoading(option.packageType);

    try {
      if (!isSubscribed) {
        // New subscription - open Paddle checkout
        openPaddleCheckout({
          priceId: getPaddlePriceId(option.packageType as "starter" | "pro"),
          userId: user?.id || "",
          userEmail: user?.email || undefined,
          successUrl: `${window.location.origin}/dashboard`,
        });
      } else if (option.packageType !== currentPlan) {
        // Upgrade/downgrade existing subscription
        await updatePlan.mutateAsync({
          newPlan: option.packageType as "starter" | "pro",
        });
        window.location.reload();
      }
    } catch (error) {
      console.error("Plan selection error:", error);
      toast({
        title: t("billing.planUpdateFailed", "Plan Update Failed"),
        description:
          error instanceof Error
            ? error.message
            : t("billing.tryAgain", "Failed to update plan. Please try again."),
        variant: "destructive",
      });
    } finally {
      setIsLoading(null);
    }
  };

  const getButtonText = (option: (typeof pricingOptions)[0]) => {
    if (option.isBusiness)
      return t("landingPage.newPricing.business.buttonText");
    if (!isSubscribed) {
      return option.hasTrial
        ? "7 days free trial"
        : t("landingPage.newPricing.pro.buttonText");
    }
    if (option.packageType === currentPlan)
      return t("billing.currentPlan", "Current Plan");
    if (option.packageType === "pro" && currentPlan === "starter")
      return t("billing.upgrade", "Upgrade");
    if (option.packageType === "starter" && currentPlan === "pro")
      return t("billing.downgrade", "Downgrade");
    return t("billing.select", "Select");
  };

  const isCurrentPlan = (packageType: string) =>
    isSubscribed && packageType === currentPlan && packageType !== "business";

  return (
    <div className={`${fraunces.variable} mb-8`}>
      <div className="mb-6">
        <h2 className="font-fraunces text-2xl text-[#1C1C1C] dark:text-white">
          {t("billing.choosePlan", "Choose Your Plan")}
        </h2>
        <p className="mt-1 text-sm text-[#696969] dark:text-gray-400">
          {t(
            "billing.planDescription",
            "Select the plan that best fits your restaurant business",
          )}
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-8 lg:grid-cols-3">
        {pricingOptions.map((option, index) => (
          <div
            key={index}
            className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 ${
              option.featured
                ? "z-10 scale-105 border-[#FF811A] bg-white shadow-xl shadow-[#FF811A]/10"
                : isCurrentPlan(option.packageType)
                ? "border-green-500 bg-white shadow-lg shadow-green-500/10"
                : "border-gray-200 bg-white shadow-sm hover:border-[#FF811A]/30 hover:shadow-lg"
            }`}
          >
            {/* Featured Badge */}
            {option.featured && !isCurrentPlan(option.packageType) && (
              <div className="bg-[#FF811A] px-4 py-2 text-center text-sm font-semibold text-white">
                {t("landingPage.newPricing.mostPopular")}
              </div>
            )}

            {/* Current Plan Badge */}
            {isCurrentPlan(option.packageType) && (
              <div className="bg-green-500 px-4 py-2 text-center text-sm font-semibold text-white">
                {t("billing.currentPlan", "Current Plan")}
              </div>
            )}

            <div className="flex flex-1 flex-col p-8">
              {/* Plan Name */}
              <h3 className="font-fraunces text-2xl text-[#1C1C1C]">
                {option.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#FF811A]">
                {option.subtitle}
              </p>
              <p className="mt-2 text-sm text-[#696969]">
                {option.description}
              </p>

              {/* Price */}
              <div className="mt-6">
                <div className="flex items-baseline gap-2">
                  {option.originalPrice && (
                    <span className="text-lg text-[#696969] line-through">
                      {option.originalPrice}
                    </span>
                  )}
                  <span className="font-fraunces text-5xl text-[#1C1C1C]">
                    {option.price}
                  </span>
                  <span className="text-[#696969]">{option.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="mt-8 flex-1 space-y-4">
                {option.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                        option.featured ? "bg-[#FF811A]" : "bg-[#FF811A]/10"
                      }`}
                    >
                      <Icons.check
                        className={`h-3 w-3 ${
                          option.featured ? "text-white" : "text-[#FF811A]"
                        }`}
                      />
                    </span>
                    <span className="text-sm text-[#696969]">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button
                onClick={() => handleSelectPlan(option)}
                disabled={
                  isLoading !== null || isCurrentPlan(option.packageType)
                }
                className={`mt-8 flex h-14 w-full items-center justify-center rounded-xl text-base font-semibold transition-all duration-300 disabled:opacity-50 ${
                  option.buttonStyle === "primary"
                    ? "bg-[#FF811A] text-white hover:bg-[#E5740F] hover:shadow-lg hover:shadow-[#FF811A]/25"
                    : isCurrentPlan(option.packageType)
                    ? "cursor-not-allowed border-2 border-green-500 text-green-600"
                    : "border-2 border-[#FF811A]/30 text-[#FF811A] hover:border-[#FF811A] hover:bg-[#FF811A]/5"
                }`}
              >
                {isLoading === option.packageType ? (
                  <Icons.spinner className="h-5 w-5 animate-spin" />
                ) : (
                  <>
                    {getButtonText(option)}
                    {!isCurrentPlan(option.packageType) && (
                      <Icons.arrowRight className="ml-2 h-4 w-4" />
                    )}
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
