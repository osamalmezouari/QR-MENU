"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { isAuthError } from "@supabase/supabase-js";
import { type TFunction } from "i18next";
import * as React from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { z } from "zod";

import { FormInput } from "~/components/FormInput/FormInput";
import { Button } from "~/components/ui/button";
import { Form, FormField } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { useToast } from "~/components/ui/use-toast";
import { supabase } from "~/server/supabase/supabaseClient";
import { type ZodReturnType } from "~/utils";

const registerValidationSchema = (translate: TFunction) =>
  z
    .object({
      email: z.string().email(),
      password: z
        .string()
        .min(8, translate("common.passwordLengthValidation"))
        .regex(/[A-Z]/, translate("common.passwordUppercaseValidation"))
        .regex(/[a-z]/, translate("common.passwordLowercaseValidation"))
        .regex(
          /[^A-Za-z0-9]/,
          translate("common.passwordSpecialCharacterValidation"),
        ),
      passwordConfirmation: z.string(),
    })
    .refine((data) => data.password === data.passwordConfirmation, {
      message: translate("common.passwordConfirmationValidation"),
      path: ["passwordConfirmation"],
    });

type RegisterFormValues = ZodReturnType<typeof registerValidationSchema>;

const translations = {
  en: {
    hello: "Hello",
    confirmYourEmailAddress: "Confirm your email address.",
    resetYourEmail: "Reset your email.",
    confirmYourEmailAddressDescription:
      "Please confirm your email address by clicking the button below.",
    resetYourEmailDescription:
      "Click the button below to reset your email address.",
    buttonText: "Continue",
    orCopyAndPaste: "or copy and paste this URL into your browser:",
  },
  pl: {
    hello: "Witaj",
    confirmYourEmailAddress: "Potwierdź swój adres email.",
    resetYourEmail: "Zresetuj Adres Email.",
    confirmYourEmailAddressDescription:
      "Potwierdź swój adres email klikając w przycisk poniżej.",
    buttonText: "Kontynuuj",
    orCopyAndPaste: "lub skopiuj i wklej ten adres URL do przeglądarki:",
  },
};

export function UserAuthForm() {
  const { toast } = useToast();
  const { t, i18n } = useTranslation();
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerValidationSchema(t)),
    defaultValues: {
      email: "",
      password: "",
      passwordConfirmation: "",
    },
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      await supabase().auth.signUp({
        ...data,
        options: {
          data: translations[i18n.language as "en" | "pl"],
        },
      });

      toast({
        title: t("register.checkYourEmailForConfirmation"),
        description: t("common.confirmYourEmail"),
        variant: "default",
        duration: 9000,
      });
    } catch (e) {
      if (isAuthError(e)) {
        toast({
          title: "Error",
          description: e.message,
          variant: "destructive",
          duration: 9000,
        });
      }
    }
  };

  return (
    <Form {...form}>
      <form
        className="grid gap-4"
        onSubmit={(e) => void form.handleSubmit(onSubmit)(e)}
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormInput label={t("common.emailLabel")}>
              <Input
                {...field}
                className="h-12 rounded-lg border-gray-200 bg-white px-4 text-base text-gray-900 transition-all focus:border-[#FF811A] focus:ring-[#FF811A]/20"
                placeholder="you@example.com"
              />
            </FormInput>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormInput label={t("common.passwordLabel")}>
              <Input
                {...field}
                type="password"
                className="h-12 rounded-lg border-gray-200 bg-white px-4 text-base text-gray-900 transition-all focus:border-[#FF811A] focus:ring-[#FF811A]/20"
                placeholder="••••••••"
              />
            </FormInput>
          )}
        />
        <FormField
          control={form.control}
          name="passwordConfirmation"
          render={({ field }) => (
            <FormInput label={t("common.passwordConfirmLabel")}>
              <Input
                {...field}
                type="password"
                className="h-12 rounded-lg border-gray-200 bg-white px-4 text-base text-gray-900 transition-all focus:border-[#FF811A] focus:ring-[#FF811A]/20"
                placeholder="••••••••"
              />
            </FormInput>
          )}
        />

        {/* Password Requirements */}
        <div className="rounded-lg border border-gray-100 bg-gray-50 p-4">
          <p className="mb-2 text-xs font-medium text-gray-500">
            Password requirements:
          </p>
          <ul className="grid grid-cols-2 gap-1 text-xs text-gray-400">
            <li className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#FF811A]"></span>
              At least 8 characters
            </li>
            <li className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#FF811A]"></span>
              One uppercase letter
            </li>
            <li className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#FF811A]"></span>
              One lowercase letter
            </li>
            <li className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#FF811A]"></span>
              One special character
            </li>
          </ul>
        </div>

        <Button
          loading={form.formState.isSubmitting}
          type="submit"
          className="mt-2 h-12 rounded-lg bg-[#FF811A] text-base font-semibold text-white shadow-lg shadow-[#FF811A]/25 transition-all hover:bg-[#E5740F] hover:shadow-xl hover:shadow-[#FF811A]/30"
        >
          {t("register.submitButton") || "Create Account"}
        </Button>
      </form>
    </Form>
  );
}
