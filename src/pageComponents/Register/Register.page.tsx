import Link from "next/link";
import React from "react";
import { UserAuthForm } from "./molecules/UserAuthForm";
import { useServerTranslation } from "~/i18n";

export const Register = async () => {
  const { t } = await useServerTranslation();

  return (
    <div className="flex w-full flex-col">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="font-fraunces text-3xl font-bold tracking-tight text-[#1C1C1C] md:text-4xl">
          {t("register.title") || "Create Account"}
        </h1>
        <p className="mt-3 text-gray-500">
          Create your account to start building beautiful menus.
        </p>
      </div>

      {/* Form */}
      <UserAuthForm />

      {/* Links */}
      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            className="font-semibold text-[#FF811A] transition-colors hover:text-[#E5740F] hover:underline"
            href="/login"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};
