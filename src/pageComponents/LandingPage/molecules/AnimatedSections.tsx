"use client";

import Image from "next/image";
import { Button } from "~/components/ui/button";
import { Fraunces, Urbanist } from "next/font/google";
import heroImage from "~/assets/hero.png";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ScrollAnimate } from "~/components/ScrollAnimate/ScrollAnimate";
import { useState } from "react";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { Label } from "~/components/ui/label";
import { useToast } from "~/components/ui/use-toast";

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

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section
      id="hero"
      className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative min-h-screen overflow-hidden bg-[#FFF8F3]`}
    >
      {/* Decorative Wave Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg
          className="h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <pattern
            id="wave"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 10 Q5 5 10 10 T20 10"
              fill="none"
              stroke="#FF811A"
              strokeWidth="0.5"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#wave)" />
        </svg>
      </div>

      {/* Content Container */}
      <div className="container relative z-10 flex flex-col items-center px-4 pb-8 pt-32">
        {/* Centered Text Content */}
        <div className="flex max-w-4xl flex-col items-center text-center">
          {/* Main Heading - Single Line */}
          <ScrollAnimate variant="fade-up" duration={800}>
            <h1 className="font-fraunces text-4xl leading-[1.1] text-[#1C1C1C] md:text-5xl lg:text-6xl xl:text-7xl">
              {t("landingPage.hero.title")}{" "}
              <span className="italic text-[#FF811A]">
                {t("landingPage.hero.titleHighlight")}
              </span>
            </h1>
          </ScrollAnimate>

          {/* Subtitle - Feature-based marketing */}
          <ScrollAnimate variant="fade-up" delay={200} duration={800}>
            <p className="mt-6 max-w-2xl text-lg text-[#696969] md:text-xl">
              {t("landingPage.hero.subtitle")}
            </p>
          </ScrollAnimate>
        </div>

        {/* Large Pill-Shaped Hero Image */}
        <ScrollAnimate
          variant="zoom-in"
          delay={400}
          duration={1000}
          className="relative mt-12 w-full max-w-5xl"
        >
          {/* Image Container with Pill Shape */}
          <div className="relative overflow-hidden rounded-[3rem] border-4 border-[#FF811A]/20 shadow-2xl shadow-[#FF811A]/10 md:rounded-[5rem]">
            {/* Gradient Overlay */}
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#FFF8F3]/20 to-transparent" />

            <Image
              src={heroImage}
              alt={t("landingPage.section1.heroImageAlt")}
              width={1200}
              height={600}
              priority
              className="h-auto w-full object-cover"
            />
          </div>
        </ScrollAnimate>

        {/* Bottom Info Bar */}
        <ScrollAnimate variant="fade-up" delay={600} duration={800}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-[#696969] md:gap-8">
            <div className="flex items-center gap-2">
              <span className="font-medium uppercase tracking-wider text-[#FF811A]">
                {t("landingPage.hero.saveMoney")}
              </span>
              <span>:</span>
              <span>{t("landingPage.hero.noPrintingCosts")}</span>
            </div>
            <span className="hidden text-[#FF811A] md:inline">+</span>
            <div className="flex items-center gap-2">
              <span className="font-medium uppercase tracking-wider text-[#FF811A]">
                {t("landingPage.hero.updateInstantly")}
              </span>
              <span>:</span>
              <span>{t("landingPage.hero.changePricesSeconds")}</span>
            </div>
          </div>
        </ScrollAnimate>

        {/* CTA Buttons */}
        <ScrollAnimate variant="fade-up" delay={800} duration={800}>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
            <Link href="/login">
              <Button className="h-[52px] rounded-xl bg-[#FF811A] px-8 py-3.5 text-base font-medium text-white transition-all hover:bg-[#E5740F] hover:shadow-lg hover:shadow-[#FF811A]/25">
                {t("landingPage.section1.getStarted")}
              </Button>
            </Link>
            <Link
              href="https://www.trustpilot.com/review/restoriaqr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-[52px] items-center gap-3 rounded-xl border-2 border-gray-200 bg-white px-5 transition-all hover:border-[#00b67a] hover:shadow-md"
            >
              {/* Trustpilot Logo */}
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
                  fill="#00b67a"
                />
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-xs text-[#696969]">
                  {t("landingPage.hero.excellentOn")}
                </span>
                <span className="text-sm font-semibold text-[#1C1C1C] group-hover:text-[#00b67a]">
                  {t("landingPage.hero.trustpilot")}
                </span>
              </div>
              {/* Star Rating */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="#00b67a"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
            </Link>
          </div>
        </ScrollAnimate>
      </div>

      {/* Floating CTA Badge */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="animate-spin-slow relative h-24 w-24">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#FF811A]/30" />
          <div className="absolute inset-2 flex items-center justify-center rounded-full bg-[#FF811A] text-white shadow-lg">
            <svg
              className="h-8 w-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesSection() {
  const { t } = useTranslation();

  return (
    <section
      id="features"
      className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative bg-white py-24 lg:py-32`}
    >
      <div className="container px-4">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <ScrollAnimate variant="fade-up">
            <span className="mb-4 text-sm font-medium uppercase tracking-widest text-[#FF811A]">
              {t("landingPage.features.tagline")}
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="mb-6 max-w-3xl font-fraunces text-4xl text-[#1C1C1C] md:text-5xl lg:text-6xl">
              {t("landingPage.features.title")}{" "}
              <span className="text-[#FF811A]">
                {t("landingPage.features.titleHighlight")}
              </span>
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="max-w-2xl text-lg text-[#696969]">
              {t("landingPage.features.subtitle")}
            </p>
          </ScrollAnimate>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 - Multi-Language */}
          <ScrollAnimate variant="fade-up" delay={0}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-[#FF811A]/30 hover:shadow-lg">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FF811A]/5 transition-all group-hover:bg-[#FF811A]/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FF811A]/10">
                  <svg
                    className="h-7 w-7 text-[#FF811A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 font-fraunces text-2xl text-[#1C1C1C]">
                  <span className="text-[#FF811A]">
                    {t("landingPage.features.multiLanguage.title")}
                  </span>{" "}
                  {t("landingPage.features.multiLanguage.titleSuffix")}
                </h3>
                <p className="leading-relaxed text-[#696969]">
                  {t("landingPage.features.multiLanguage.description")}
                </p>
              </div>
            </div>
          </ScrollAnimate>

          {/* Card 2 - No Printing Costs */}
          <ScrollAnimate variant="fade-up" delay={150}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-[#FF811A]/30 hover:shadow-lg">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FF811A]/5 transition-all group-hover:bg-[#FF811A]/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FF811A]/10">
                  <svg
                    className="h-7 w-7 text-[#FF811A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 font-fraunces text-2xl text-[#1C1C1C]">
                  <span className="text-[#FF811A]">
                    {t("landingPage.features.zeroPrinting.title")}
                  </span>{" "}
                  {t("landingPage.features.zeroPrinting.titleSuffix")}
                </h3>
                <p className="leading-relaxed text-[#696969]">
                  {t("landingPage.features.zeroPrinting.description")}
                </p>
              </div>
            </div>
          </ScrollAnimate>

          {/* Card 3 - Instant Updates */}
          <ScrollAnimate variant="fade-up" delay={300}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-[#FF811A]/30 hover:shadow-lg">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FF811A]/5 transition-all group-hover:bg-[#FF811A]/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FF811A]/10">
                  <svg
                    className="h-7 w-7 text-[#FF811A]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 font-fraunces text-2xl text-[#1C1C1C]">
                  <span className="text-[#FF811A]">
                    {t("landingPage.features.instantUpdates.title")}
                  </span>{" "}
                  {t("landingPage.features.instantUpdates.titleSuffix")}
                </h3>
                <p className="leading-relaxed text-[#696969]">
                  {t("landingPage.features.instantUpdates.description")}
                </p>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

export function ShowcaseSection() {
  const { t } = useTranslation();

  return (
    <section
      className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative bg-[#FFF8F3] py-24 lg:py-32`}
    >
      <div className="container px-4">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
          {/* Image */}
          <ScrollAnimate variant="fade-right" className="relative flex-1">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#FF811A]/10 to-transparent blur-2xl" />
            <Image
              src="/chef_showcase.png"
              alt={t("landingPage.section2.showcaseAlt")}
              width={600}
              height={600}
              className="relative h-auto w-full rounded-3xl object-cover shadow-2xl"
            />
          </ScrollAnimate>

          {/* Content */}
          <div className="flex-1 space-y-8">
            <ScrollAnimate variant="fade-left">
              <span className="text-sm font-medium uppercase tracking-widest text-[#FF811A]">
                {t("landingPage.showcase.tagline")}
              </span>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-left" delay={100}>
              <h2 className="font-fraunces text-4xl text-[#1C1C1C] md:text-5xl">
                {t("landingPage.showcase.title")}
              </h2>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-left" delay={200}>
              <p className="text-lg leading-relaxed text-[#696969]">
                {t("landingPage.showcase.description")}
              </p>
            </ScrollAnimate>

            {/* Feature List */}
            <ScrollAnimate variant="fade-left" delay={300}>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF811A]">
                    <svg
                      className="h-3 w-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="text-[#1C1C1C]">
                    {t("landingPage.showcase.feature1")}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF811A]">
                    <svg
                      className="h-3 w-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="text-[#1C1C1C]">
                    {t("landingPage.showcase.feature2")}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF811A]">
                    <svg
                      className="h-3 w-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="text-[#1C1C1C]">
                    {t("landingPage.showcase.feature3")}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF811A]">
                    <svg
                      className="h-3 w-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span className="text-[#1C1C1C]">
                    {t("landingPage.showcase.feature4" as any)}
                  </span>
                </li>
              </ul>
            </ScrollAnimate>

            <ScrollAnimate variant="fade-left" delay={400}>
              <Link href="/login">
                <Button className="bg-[#FF811A] px-8 py-6 text-lg text-white hover:bg-[#E5740F]">
                  {t("landingPage.section1.getStarted")}
                </Button>
              </Link>
            </ScrollAnimate>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Show success message
    toast({
      title: "Message sent!",
      description: "We'll get back to you as soon as possible.",
      variant: "default",
    });

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setLoading(false);
  };

  return (
    <section
      id="contact"
      className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative bg-[#FF811A] py-24 lg:py-32`}
    >
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
      <div className="container relative px-4">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left Side: Content */}
          <div className="text-center lg:text-left">
            <ScrollAnimate variant="fade-up">
              <h2 className="mb-6 font-fraunces text-4xl text-white md:text-5xl lg:text-6xl">
                {t("landingPage.cta.title")}
              </h2>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-up" delay={100}>
              <p className="mb-6 text-lg text-white/80">
                {t("landingPage.cta.subtitle")}
              </p>
            </ScrollAnimate>
          </div>

          {/* Right Side: Contact Form */}
          <ScrollAnimate variant="fade-left" delay={300} className="w-full">
            <div className="rounded-3xl bg-white p-6 shadow-2xl md:p-8">
              <h3 className="mb-6 font-fraunces text-2xl font-bold text-[#1C1C1C]">
                Contact Us
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cta-name" className="text-[#1C1C1C]">
                    Name
                  </Label>
                  <Input
                    id="cta-name"
                    name="name"
                    placeholder="Your name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="border-gray-200 bg-gray-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cta-email" className="text-[#1C1C1C]">
                    Email
                  </Label>
                  <Input
                    id="cta-email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="border-gray-200 bg-gray-50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cta-message" className="text-[#1C1C1C]">
                    Message
                  </Label>
                  <Textarea
                    id="cta-message"
                    name="message"
                    placeholder="How can we help?"
                    className="min-h-[100px] border-gray-200 bg-gray-50"
                    required
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <Button
                  type="submit"
                  className="mt-2 w-full bg-[#FF811A] py-6 text-lg font-semibold text-white hover:bg-[#E5740F]"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24">
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </div>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}
