import Link from "next/link";
import React from "react";

import { UserAuthForm } from "./molecules/UserAuthForm";
import { useServerTranslation } from "~/i18n";

export const Login = async () => {
  const { t } = await useServerTranslation();

  return (
    <div className="flex w-full flex-col">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="font-fraunces text-3xl font-bold tracking-tight text-[#1C1C1C] md:text-4xl">
          {t("login.title") || "Welcome Back"}
        </h1>
        <p className="mt-3 text-gray-500">
          Enter your email and password to access your account.
        </p>
      </div>

      {/* Form */}
      <UserAuthForm />

      {/* Links */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link
            className="font-semibold text-[#FF811A] transition-colors hover:text-[#E5740F] hover:underline"
            href="/register"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};
