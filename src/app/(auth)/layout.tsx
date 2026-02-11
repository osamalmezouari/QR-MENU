"use client";

import Link from "next/link";
import { type PropsWithChildren } from "react";
import { withPublicRoute } from "~/providers/AuthProvider/withPublicRoute";
import { Fraunces, Urbanist } from "next/font/google";
import { useTranslation } from "react-i18next";

// Fraunces - Elegant serif font for headings (same as landing page)
const fraunces = Fraunces({
  weight: ["400", "500", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-fraunces",
});

// Urbanist - Clean sans-serif font for body text (same as landing page)
const urbanist = Urbanist({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-urbanist",
});

const Layout = ({ children }: PropsWithChildren) => {
  const { t } = useTranslation();
  return (
    <div
      className={`${fraunces.variable} ${urbanist.variable} ${urbanist.className} flex h-screen w-screen overflow-hidden bg-[#F8FAFC]`}
    >
      {/* Left Side - Video (Full Height) */}
      <div className="relative hidden w-1/2 overflow-hidden lg:block">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/scanQrVideo.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />

        {/* Logo */}
        <div className="absolute left-8 top-8 z-20">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF811A]">
              <svg
                className="h-6 w-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"
                />
              </svg>
            </div>
            <span className="text-xl font-semibold text-white">Restoria QR</span>
          </Link>
        </div>

        {/* Quote at Bottom */}
        <div className="absolute bottom-12 left-8 right-8 z-20">
          <p className="font-fraunces text-2xl font-medium leading-relaxed text-white md:text-3xl">
            "The easiest way to manage our restaurant menu. Our customers love
            it!"
          </p>
          <div className="mt-4">
            <p className="font-semibold text-[#FF811A]">Restaurant Owner</p>
            <p className="text-sm text-white/70">Happy Restoria QR Customer</p>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex w-full flex-col lg:w-1/2">
        {/* Form Container - Centered */}
        <div className="flex flex-1 flex-col items-center justify-center px-8 lg:px-16">
          <div className="w-full max-w-md">{children}</div>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 text-center lg:text-left">
          <p className="text-sm text-gray-400">
            {t("footer.allRightsReserved", { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default withPublicRoute(Layout);
