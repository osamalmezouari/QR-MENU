"use client";

import Image from "next/image";
import { Button } from "~/components/ui/button";
import { Fraunces, Urbanist } from "next/font/google";
import heroImage from "~/assets/hero.png";
import showcase from "~/assets/showcase.png";
import showcaseMobile from "~/assets/showcaseMobile.png";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ScrollAnimate } from "~/components/ScrollAnimate/ScrollAnimate";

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
    <section id="hero" className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative min-h-screen overflow-hidden bg-[#FFF8F3]`}>
      {/* Decorative Wave Pattern Background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="wave" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M0 10 Q5 5 10 10 T20 10" fill="none" stroke="#FF811A" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#wave)"/>
        </svg>
      </div>
      
      {/* Content Container */}
      <div className="container relative z-10 flex flex-col items-center px-4 pt-32 pb-8">
        {/* Centered Text Content */}
        <div className="flex flex-col items-center text-center max-w-4xl">
          {/* Main Heading - Single Line */}
          <ScrollAnimate variant="fade-up" duration={800}>
            <h1 className="font-fraunces text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-[#1C1C1C] leading-[1.1]">
              Modern Restaurant <span className="text-[#FF811A] italic">QR Menus</span>
            </h1>
          </ScrollAnimate>

          {/* Subtitle - Feature-based marketing */}
          <ScrollAnimate variant="fade-up" delay={200} duration={800}>
            <p className="mt-6 text-lg md:text-xl text-[#696969] max-w-2xl">
              Multi-language support. Zero printing costs. Instant updates. 
              Create a menu your customers scan, read in their language, and love.
            </p>
          </ScrollAnimate>
        </div>

        {/* Large Pill-Shaped Hero Image */}
        <ScrollAnimate variant="zoom-in" delay={400} duration={1000} className="relative mt-12 w-full max-w-5xl">
          {/* Image Container with Pill Shape */}
          <div className="relative overflow-hidden rounded-[3rem] md:rounded-[5rem] border-4 border-[#FF811A]/20 shadow-2xl shadow-[#FF811A]/10">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8F3]/20 to-transparent z-10 pointer-events-none" />
            
            <Image
              src={heroImage}
              alt={t("landingPage.section1.heroImageAlt")}
              width={1200}
              height={600}
              priority
              className="w-full h-auto object-cover"
            />
          </div>
        </ScrollAnimate>

        {/* Bottom Info Bar */}
        <ScrollAnimate variant="fade-up" delay={600} duration={800}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-sm text-[#696969]">
            <div className="flex items-center gap-2">
              <span className="uppercase tracking-wider text-[#FF811A] font-medium">Save Money</span>
              <span>:</span>
              <span>No more printing costs</span>
            </div>
            <span className="hidden md:inline text-[#FF811A]">+</span>
            <div className="flex items-center gap-2">
              <span className="uppercase tracking-wider text-[#FF811A] font-medium">Update Instantly</span>
              <span>:</span>
              <span>Change prices and items in seconds</span>
            </div>
          </div>
        </ScrollAnimate>

        {/* CTA Buttons */}
        <ScrollAnimate variant="fade-up" delay={800} duration={800}>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
            <Link href="/login">
              <Button className="bg-[#FF811A] px-8 py-3.5 text-base font-medium text-white transition-all hover:bg-[#E5740F] hover:shadow-lg hover:shadow-[#FF811A]/25 rounded-xl h-[52px]">
                {t("landingPage.section1.getStarted")}
              </Button>
            </Link>
            <Link 
              href="https://www.trustpilot.com/review/feastqr.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border-2 border-gray-200 bg-white px-5 transition-all hover:border-[#00b67a] hover:shadow-md h-[52px]"
            >
              {/* Trustpilot Logo */}
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#00b67a"/>
              </svg>
              <div className="flex flex-col items-start">
                <span className="text-xs text-[#696969]">Excellent on</span>
                <span className="text-sm font-semibold text-[#1C1C1C] group-hover:text-[#00b67a]">Trustpilot</span>
              </div>
              {/* Star Rating */}
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-4 w-4" viewBox="0 0 24 24" fill="#00b67a">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
              </div>
            </Link>
          </div>
        </ScrollAnimate>
      </div>

      {/* Floating CTA Badge */}
      <div className="absolute bottom-8 right-8 hidden lg:block">
        <div className="relative h-24 w-24 animate-spin-slow">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#FF811A]/30" />
          <div className="absolute inset-2 flex items-center justify-center rounded-full bg-[#FF811A] text-white shadow-lg">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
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
    <section id="features" className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative bg-white py-24 lg:py-32`}>
      <div className="container px-4">
        {/* Section Header */}
        <div className="mb-16 flex flex-col items-center text-center">
          <ScrollAnimate variant="fade-up">
            <span className="mb-4 text-sm font-medium uppercase tracking-widest text-[#FF811A]">
              Why FeastQR
            </span>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={100}>
            <h2 className="font-fraunces mb-6 max-w-3xl text-4xl text-[#1C1C1C] md:text-5xl lg:text-6xl">
              Save Time, Save Money,{" "}
              <span className="text-[#FF811A]">Reach Everyone</span>
            </h2>
          </ScrollAnimate>
          <ScrollAnimate variant="fade-up" delay={200}>
            <p className="max-w-2xl text-lg text-[#696969]">
              Three powerful features that help restaurants grow smarter.
            </p>
          </ScrollAnimate>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 - Multi-Language */}
          <ScrollAnimate variant="fade-up" delay={0}>
            <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-[#FF811A]/30 hover:shadow-lg h-full">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FF811A]/5 transition-all group-hover:bg-[#FF811A]/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FF811A]/10">
                  <svg className="h-7 w-7 text-[#FF811A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                </div>
                <h3 className="font-fraunces mb-3 text-2xl text-[#1C1C1C]">
                  <span className="text-[#FF811A]">Multi-Language</span> Menus
                </h3>
                <p className="text-[#696969] leading-relaxed">
                  Offer your menu in Arabic, English, French, Spanish, and 15+ other languages. Tourists and locals alike can read your menu in their own language.
                </p>
              </div>
            </div>
          </ScrollAnimate>

          {/* Card 2 - No Printing Costs */}
          <ScrollAnimate variant="fade-up" delay={150}>
            <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-[#FF811A]/30 hover:shadow-lg h-full">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FF811A]/5 transition-all group-hover:bg-[#FF811A]/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FF811A]/10">
                  <svg className="h-7 w-7 text-[#FF811A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-fraunces mb-3 text-2xl text-[#1C1C1C]">
                  <span className="text-[#FF811A]">Zero</span> Printing Costs
                </h3>
                <p className="text-[#696969] leading-relaxed">
                  Stop reprinting menus every time prices change. Update your digital menu once, and every customer sees the latest version instantly.
                </p>
              </div>
            </div>
          </ScrollAnimate>

          {/* Card 3 - Instant Updates */}
          <ScrollAnimate variant="fade-up" delay={300}>
            <div className="group relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:border-[#FF811A]/30 hover:shadow-lg h-full">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FF811A]/5 transition-all group-hover:bg-[#FF811A]/10" />
              <div className="relative">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FF811A]/10">
                  <svg className="h-7 w-7 text-[#FF811A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-fraunces mb-3 text-2xl text-[#1C1C1C]">
                  <span className="text-[#FF811A]">Instant</span> Menu Updates
                </h3>
                <p className="text-[#696969] leading-relaxed">
                  Change a dish, update a price, or add a photo — it takes seconds. Customers scanning your QR code always see the freshest menu.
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
    <section className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative bg-[#FFF8F3] py-24 lg:py-32`}>
      <div className="container px-4">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-24">
          {/* Image */}
          <ScrollAnimate variant="fade-right" className="relative flex-1">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#FF811A]/10 to-transparent blur-2xl" />
            <Image
              src={showcase}
              alt={t("landingPage.section2.showcaseAlt")}
              width={600}
              height={400}
              className="relative rounded-2xl shadow-xl"
            />
          </ScrollAnimate>

          {/* Content */}
          <div className="flex-1 space-y-8">
            <ScrollAnimate variant="fade-left">
              <span className="text-sm font-medium uppercase tracking-widest text-[#FF811A]">
                For Restaurant Owners
              </span>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-left" delay={100}>
              <h2 className="font-fraunces text-4xl text-[#1C1C1C] md:text-5xl">
                Run Your Restaurant Smarter
              </h2>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-left" delay={200}>
              <p className="text-lg leading-relaxed text-[#696969]">
                Stop wasting money on printed menus that go out of date. With FeastQR, you update your menu once and every customer sees the latest version — no reprinting required.
              </p>
            </ScrollAnimate>
            
            {/* Feature List */}
            <ScrollAnimate variant="fade-left" delay={300}>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF811A]">
                    <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-[#1C1C1C]">Update prices and items instantly</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF811A]">
                    <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-[#1C1C1C]">Eliminate printing costs forever</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF811A]">
                    <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="text-[#1C1C1C]">Serve international customers easily</span>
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

export function MobileShowcaseSection() {
  const { t } = useTranslation();

  return (
    <section className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative bg-white py-24 lg:py-32`}>
      <div className="container px-4">
        <div className="flex flex-col-reverse items-center gap-16 lg:flex-row lg:gap-24">
          {/* Content */}
          <div className="flex-1 space-y-8">
            <ScrollAnimate variant="fade-right">
              <span className="text-sm font-medium uppercase tracking-widest text-[#FF811A]">
                For Your Customers
              </span>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-right" delay={100}>
              <h2 className="font-fraunces text-4xl text-[#1C1C1C] md:text-5xl">
                A Better Dining Experience
              </h2>
            </ScrollAnimate>
            <ScrollAnimate variant="fade-right" delay={200}>
              <p className="text-lg leading-relaxed text-[#696969]">
                Customers scan your QR code and instantly see your menu in their language — no app downloads, no waiting. It's fast, smooth, and works on any phone.
              </p>
            </ScrollAnimate>
            
            <ScrollAnimate variant="fade-right" delay={300}>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                  <svg className="h-5 w-5 text-[#FF811A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm text-[#1C1C1C]">Works on Any Phone</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                  <svg className="h-5 w-5 text-[#FF811A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                  <span className="text-sm text-[#1C1C1C]">15+ Languages</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                  <svg className="h-5 w-5 text-[#FF811A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm text-[#1C1C1C]">No App Needed</span>
                </div>
              </div>
            </ScrollAnimate>
          </div>

          {/* Image */}
          <ScrollAnimate variant="fade-left" className="relative flex-1 flex justify-center">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-l from-[#FF811A]/10 to-transparent blur-2xl" />
            <Image
              src={showcaseMobile}
              alt={t("landingPage.section2.showcaseMobileAlt")}
              height={500}
              width={350}
              className="relative drop-shadow-2xl"
            />
          </ScrollAnimate>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  const { t } = useTranslation();

  return (
    <section className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} relative bg-[#FF811A] py-24 lg:py-32`}>
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
      <div className="container relative px-4 text-center">
        <ScrollAnimate variant="fade-up">
          <h2 className="font-fraunces mb-6 text-4xl text-white md:text-5xl lg:text-6xl">
            Stop Printing. Start Saving.
          </h2>
        </ScrollAnimate>
        <ScrollAnimate variant="fade-up" delay={100}>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-white/80">
            Create your digital menu in minutes. Update it anytime. Let customers view it in any language. Start free today.
          </p>
        </ScrollAnimate>
        <ScrollAnimate variant="fade-up" delay={200}>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/login">
              <Button className="bg-white px-10 py-6 text-lg text-[#FF811A] hover:bg-white/90">
                {t("landingPage.section1.getStarted")}
              </Button>
            </Link>
            <Link href="mailto:support@feastqr.com">
              <Button variant="outline" className="border-white px-10 py-6 text-lg text-white hover:bg-white/10">
                Contact Us
              </Button>
            </Link>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
}
