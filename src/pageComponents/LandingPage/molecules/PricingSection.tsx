"use client";

import React from "react";
import { Icons } from "~/components/Icons";
import Link from "next/link";
import { ScrollAnimate } from "~/components/ScrollAnimate/ScrollAnimate";

export function PricingSection() {
  const pricingOptions = [
    {
      name: "Starter",
      subtitle: "1 Restaurant",
      originalPrice: "$84",
      price: "$59",
      period: "/year",
      description: "Perfect for single-location restaurants",
      features: [
        "Manage 1 restaurant",
        "Digital QR menu with instant updates",
        "Multi-language support (AR, EN, FR, ES, PL)",
        "Menu categories & dish variants",
        "Nutritional info & dietary tags",
        "Generate QR codes & unique menu URL",
        "Publish/unpublish menus anytime",
      ],
      featured: false,
      buttonText: "Get Started",
      buttonStyle: "outline",
    },
    {
      name: "Pro",
      subtitle: "Up to 3 Restaurants",
      originalPrice: "$222",
      price: "$156",
      period: "/year",
      description: "Best for growing restaurant groups",
      features: [
        "Manage up to 3 restaurants",
        "All Starter features per restaurant",
        "Multi-restaurant dashboard",
        "Personalized onboarding support",
        "Multi-language menus per restaurant",
        "QR code generation per location",
        "Priority customer support",
      ],
      featured: true,
      buttonText: "Choose Pro",
      buttonStyle: "primary",
    },
    {
      name: "Business",
      subtitle: "More than 3 Restaurants",
      originalPrice: "",
      price: "Costum",
      period: "/year",
      description: "Ideal for franchises & large groups",
      features: [
        "Manage 3+ restaurants",
        "All Pro features",
        "Flexible per-restaurant pricing",
        "Custom onboarding & priority support",
        "Multi-language menus for all locations",
        "Dedicated account management",
        "Perfect for franchises",
      ],
      featured: false,
      buttonText: "Contact Sales",
      buttonStyle: "outline",
    },
  ];

  return (
    <section id="pricing" className="relative bg-white pb-24 pt-8 lg:pb-32 lg:pt-12">
      <div className="container px-4">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <ScrollAnimate variant="fade-up">
            <span className="mb-4 text-sm font-medium uppercase tracking-widest text-[#FF811A]">
              Pricing Plans
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="font-fraunces mb-6 max-w-3xl text-4xl text-[#1C1C1C] md:text-5xl">
              Simple, Transparent{" "}
              <span className="text-[#FF811A]">Pricing</span>
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="max-w-2xl text-lg text-[#696969]">
              Choose the plan that fits your restaurant. All plans include yearly billing with no hidden fees.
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
                  -30%
                </div>

                {/* Featured Badge */}
                {option.featured && (
                  <div className="bg-[#FF811A] px-4 py-2 text-center text-sm font-semibold text-white">
                    Most Popular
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
                    href={option.name === "Business" ? "mailto:support@feastqr.com" : "/login"}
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
            Payment via bank transfer. Get instant access to your account with flexible 24-hour payment terms.
          </p>
        </ScrollAnimate>
      </div>
    </section>
  );
}
