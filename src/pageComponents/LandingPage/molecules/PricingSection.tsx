"use client";

import React from "react";
import { Icons } from "~/components/Icons";
import Link from "next/link";
import { ScrollAnimate } from "~/components/ScrollAnimate/ScrollAnimate";
import { useTranslation } from "react-i18next";
import { Fraunces } from "next/font/google";

// Fraunces - Elegant serif font for headings
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
});

export function PricingSection() {
  const { t } = useTranslation();
  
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
      buttonText: t("landingPage.newPricing.starter.buttonText"),
      buttonStyle: "outline",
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
      buttonText: t("landingPage.newPricing.pro.buttonText"),
      buttonStyle: "primary",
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
      buttonText: t("landingPage.newPricing.business.buttonText"),
      buttonStyle: "outline",
    },
  ];

  return (
    <section id="pricing" className={`${fraunces.variable} relative bg-white pb-24 pt-8 lg:pb-32 lg:pt-12`}>
      <div className="container px-4">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <ScrollAnimate variant="fade-up">
            <span className="mb-4 text-sm font-medium uppercase tracking-widest text-[#FF811A]">
              {t("landingPage.newPricing.tagline")}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="font-fraunces mb-6 max-w-3xl text-4xl text-[#1C1C1C] md:text-5xl">
              {t("landingPage.newPricing.title")}{" "}
              <span className="text-[#FF811A]">{t("landingPage.newPricing.titleHighlight")}</span>
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="max-w-2xl text-lg text-[#696969]">
              {t("landingPage.newPricing.subtitle")}
            </p>
          </ScrollAnimate>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-3">
          {pricingOptions.map((option, index) => (
            <ScrollAnimate key={index} variant="fade-up" delay={index * 150}>
              <div
                className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 h-full ${
                  option.featured
                    ? "border-[#FF811A] bg-white shadow-xl shadow-[#FF811A]/10 scale-105 z-10"
                    : "border-gray-200 bg-white shadow-sm hover:border-[#FF811A]/30 hover:shadow-lg"
                }`}
              >
                {/* Discount Badge */}
                <div className="absolute -right-8 top-6 rotate-45 bg-red-500 px-10 py-1 text-xs font-bold text-white shadow-md">
                  {t("landingPage.newPricing.discount")}
                </div>

                {/* Featured Badge */}
                {option.featured && (
                  <div className="bg-[#FF811A] px-4 py-2 text-center text-sm font-semibold text-white">
                    {t("landingPage.newPricing.mostPopular")}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-8">
                  {/* Plan Name */}
                  <h3 className="font-fraunces text-2xl text-[#1C1C1C]">
                    {option.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#FF811A] font-medium">
                    {option.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-[#696969]">
                    {option.description}
                  </p>

                  {/* Price */}
                  <div className="mt-6">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg text-[#696969] line-through">
                        {option.originalPrice}
                      </span>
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
                        <span className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                          option.featured ? "bg-[#FF811A]" : "bg-[#FF811A]/10"
                        }`}>
                          <Icons.check className={`h-3 w-3 ${option.featured ? "text-white" : "text-[#FF811A]"}`} />
                        </span>
                        <span className="text-sm text-[#696969]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link
                    href={option.name === t("landingPage.newPricing.business.name") ? "mailto:support@feastqr.com" : "/login"}
                    className={`mt-8 flex h-14 w-full items-center justify-center rounded-xl text-base font-semibold transition-all duration-300 ${
                      option.buttonStyle === "primary"
                        ? "bg-[#FF811A] text-white hover:bg-[#E5740F] hover:shadow-lg hover:shadow-[#FF811A]/25"
                        : "border-2 border-[#FF811A]/30 text-[#FF811A] hover:border-[#FF811A] hover:bg-[#FF811A]/5"
                    }`}
                  >
                    {option.buttonText}
                    <Icons.arrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>

        {/* Payment Note */}
        <ScrollAnimate variant="fade-up" delay={500}>
          <p className="mt-12 text-center text-sm text-[#696969]">
            {t("landingPage.newPricing.paymentNote")}
          </p>
        </ScrollAnimate>
      </div>
    </section>
  );
}
