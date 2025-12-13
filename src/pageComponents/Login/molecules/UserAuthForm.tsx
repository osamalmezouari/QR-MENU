"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type Provider } from "@supabase/supabase-js";
import * as React from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { FormInput } from "~/components/FormInput/FormInput";
import { Icons } from "~/components/Icons";
import { Button } from "~/components/ui/button";
import { Form, FormField } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { useToast } from "~/components/ui/use-toast";
import { supabase } from "~/server/supabase/supabaseClient";
import {
  type LoginFormValues,
  loginValidationSchema,
} from "./UserAuthForm.schema";

const signInWithOauth = (provider: Provider) => {
  void supabase().auth.signInWithOAuth({
    provider: provider,
    options: { redirectTo: `${window.location.origin}/dashboard` },
  });
};

export function UserAuthForm() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginValidationSchema(t)),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const onSubmit = async (data: LoginFormValues) => {
    const { error } = await supabase().auth.signInWithPassword(data);

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
        duration: 9000,
      });

      return;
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
            <FormInput label={t("login.emailLabel")}>
              <Input
                {...field}
                className="h-12 rounded-lg border-gray-200 bg-white px-4 text-base text-gray-900 transition-all focus:border-[#FF811A] focus:ring-[#FF811A]/20"
                placeholder="alex.jordan@gmail.com"
              />
            </FormInput>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormInput label={t("login.passwordLabel")}>
              <Input
                {...field}
                type="password"
                className="h-12 rounded-lg border-gray-200 bg-white px-4 text-base text-gray-900 transition-all focus:border-[#FF811A] focus:ring-[#FF811A]/20"
                placeholder="••••••••"
              />
            </FormInput>
          )}
        />

        {/* Forgot Password & Remember Me */}
        <div className="flex items-center justify-between text-sm">
          <a
            href="/reset-password"
            className="font-medium text-[#FF811A] transition-colors hover:text-[#E5740F]"
          >
            {t("login.forgotPasswordButton") || "Forgot password?"}
          </a>
          <label className="flex items-center gap-2 text-gray-500">
            <span>Remember sign in details</span>
            <div className="relative">
              <input
                type="checkbox"
                className="peer h-5 w-9 cursor-pointer appearance-none rounded-full bg-gray-200 transition-colors checked:bg-[#FF811A]"
              />
              <span className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4"></span>
            </div>
          </label>
        </div>

        <Button
          loading={form.formState.isSubmitting}
          type="submit"
          className="mt-2 h-12 rounded-lg bg-[#FF811A] text-base font-semibold text-white shadow-lg shadow-[#FF811A]/25 transition-all hover:bg-[#E5740F] hover:shadow-xl hover:shadow-[#FF811A]/30"
        >
          {t("login.submitButton") || "Log in"}
        </Button>
      </form>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-[#F8FAFC] px-4 text-gray-400">OR</span>
        </div>
      </div>

      {/* Google OAuth Button */}
      <button
        type="button"
        className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white text-base font-medium text-gray-700 transition-all hover:bg-gray-50 hover:shadow-md"
        onClick={() => {
          signInWithOauth("google");
        }}
      >
        <Icons.google width={20} height={20} />
        Continue with Google
      </button>
    </Form>
  );
}
