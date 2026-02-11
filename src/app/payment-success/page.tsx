"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Icons } from "~/components/Icons";
import { Button } from "~/components/ui/button";
import { Fraunces } from "next/font/google";
import { useEffect, useState } from "react";

// Fraunces - Elegant serif font for headings
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
});

export default function PaymentSuccessPage() {
  const { t } = useTranslation();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    // Hide confetti effect after 3 seconds
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`${fraunces.variable} relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white`}
    >
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 129, 26, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 129, 26, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial Gradient Glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 129, 26, 0.3) 0%, rgba(255, 129, 26, 0.1) 40%, transparent 70%)",
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        {/* Animated Checkmark Icon */}
        <div
          className={`mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FF811A] shadow-lg shadow-[#FF811A]/30 transition-all duration-500 ${
            showConfetti ? "scale-110" : "scale-100"
          }`}
        >
          <Icons.check className="h-10 w-10 text-white" />
        </div>

        {/* Success Title */}
        <h1 className="mb-4 font-fraunces text-4xl font-semibold text-black md:text-5xl">
          {t("paymentSuccess.title", "Payment successful")}
        </h1>

        {/* Success Message */}
        <p className="mb-10 max-w-md text-lg text-[#9CA3AF]">
          {t(
            "paymentSuccess.message",
            "Success! Your payment is complete, and you're all set.",
          )}
        </p>

        {/* CTA Button */}
        <Link href="/dashboard">
          <Button className="h-12 rounded-xl bg-[#FF811A] px-8 text-base font-semibold text-white transition-all hover:bg-[#E5740F] hover:shadow-lg hover:shadow-[#FF811A]/25">
            {t("paymentSuccess.goToDashboard", "Go to Dashboard")}
          </Button>
        </Link>
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 flex flex-col items-center gap-2 text-sm text-[#6B7280]">
        <p>
          {t("paymentSuccess.poweredBy", "Powered by")}{" "}
          <span className="font-semibold text-[#FF811A]">Restoria QR</span>
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/terms"
            className="transition-colors hover:text-[#FF811A]"
          >
            {t("footer.termsAndConditions", "Terms of use")}
          </Link>
          <span>·</span>
          <Link
            href="/privacy"
            className="transition-colors hover:text-[#FF811A]"
          >
            {t("footer.privacyPolicy", "Privacy")}
          </Link>
        </div>
      </div>

      {/* Confetti Animation (CSS-based decorative elements) */}
      {showConfetti && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="animate-fall absolute h-2 w-2 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-10px",
                backgroundColor:
                  i % 3 === 0 ? "#FF811A" : i % 3 === 1 ? "#FFB366" : "#FFFFFF",
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear forwards;
        }
      `}</style>
    </div>
  );
}
