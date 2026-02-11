"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import Icon from "~/assets/icon.png";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto w-full max-w-screen-xl px-4 py-12 lg:py-16">
        <div className="md:flex md:justify-between">
          {/* Logo & Description */}
          <div className="mb-8 md:mb-0 md:max-w-xs">
            <Link href="/" className="flex items-center">
              <Image
                src={Icon}
                className="me-3"
                height={40}
                alt="Restoria QR Logo"
              />
              <span className="self-center whitespace-nowrap font-fraunces text-2xl text-[#1C1C1C]">
                Restoria QR
              </span>
            </Link>
            <p className="mt-4 text-sm text-[#696969]">
              {t("footer.description")}
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-12">
            {/* Product */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#FF811A]">
                {t("footer.product")}
              </h2>
              <ul className="space-y-3 text-sm text-[#696969]">
                <li>
                  <Link
                    href="/#features"
                    className="transition-colors hover:text-[#FF811A]"
                  >
                    {t("navbar.features")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#pricing"
                    className="transition-colors hover:text-[#FF811A]"
                  >
                    {t("navbar.pricing")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faqs"
                    className="transition-colors hover:text-[#FF811A]"
                  >
                    {t("navbar.faqs")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#FF811A]">
                {t("footer.aboutUs")}
              </h2>
              <ul className="space-y-3 text-sm text-[#696969]">
                <li>
                  <a
                    href="https://tryhards.space/"
                    className="transition-colors hover:text-[#FF811A]"
                    target="_blank"
                  >
                    {t("footer.whatWeDo")}
                  </a>
                </li>
                <li>
                  <Link
                    href="/#contact"
                    className="transition-colors hover:text-[#FF811A]"
                  >
                    {t("footer.contactUs")}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#FF811A]">
                {t("footer.legal")}
              </h2>
              <ul className="space-y-3 text-sm text-[#696969]">
                <li>
                  <Link
                    href="/legal/privacy"
                    className="transition-colors hover:text-[#FF811A]"
                  >
                    {t("footer.privacyPolicy")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/terms"
                    className="transition-colors hover:text-[#FF811A]"
                  >
                    {t("footer.termsAndConditions")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/refund"
                    className="transition-colors hover:text-[#FF811A]"
                  >
                    {t("footer.refundPolicy")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <hr className="my-8 border-gray-100" />
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-[#696969]">
            {t("footer.allRightsReserved", { year: new Date().getFullYear() })}
          </span>
        </div>
      </div>
    </footer>
  );
};
