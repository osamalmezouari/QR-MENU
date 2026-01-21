"use client";

import { Input } from "~/components/ui/input";
import { Form, FormField } from "~/components/ui/form";
import { useForm } from "react-hook-form";
import { FormInput } from "~/components/FormInput/FormInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "~/components/ui/button";
import { useToast } from "~/components/ui/use-toast";
import { useRouter } from "next/navigation";

import { useUser } from "~/providers/AuthProvider/AuthProvider";
import { assert } from "~/utils/assert";
import { useTranslation } from "react-i18next";
import { api } from "~/trpc/react";
import {
  type UpsertMenuFormValues,
  menuValidationSchema,
} from "./MenuForm.schema";

export const useUpsertMenu = () => {
  const { user } = useUser();
  const { mutateAsync } = api.menus.upsertMenu.useMutation();
  const router = useRouter();
  const { toast } = useToast();
  const upsertMenu = async (values: UpsertMenuFormValues) => {
    try {
      assert(!!user, "User should be logged in.");
      const newMenu = await mutateAsync({
        ...values,
      });

      router.push(`/menu/manage/${newMenu.slug}/restaurant`);
    } catch (error) {
      toast({
        title: "Coś poszło nie tak",
        description: "Odśwież stronę i spróbuj ponownie",
        variant: "destructive",
        duration: 5000,
      });
    }
  };

  return { mutateAsync: upsertMenu };
};

export const MenuForm = ({
  defaultValues,
}: {
  defaultValues?: UpsertMenuFormValues;
}) => {
  const { mutateAsync } = useUpsertMenu();

  const form = useForm<UpsertMenuFormValues>({
    defaultValues: {
      name: "",
      city: "",
      address: "",
      contactPhoneNumber: "",
      currencySymbol: "$",
      ...defaultValues,
    },
    resolver: zodResolver(menuValidationSchema),
  });

  const onSubmit = async (values: UpsertMenuFormValues) => {
    await mutateAsync(values);
  };

  const { t } = useTranslation();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full flex-col gap-8 p-2"
      >
        {/* Image uploaders removed as per request (now handled via in-place editing) */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormInput label={t("menuForm.nameOfRestaurant")}>
              <Input {...field} />
            </FormInput>
          )}
        />
        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormInput label={t("menuForm.city")}>
              <Input {...field} />
            </FormInput>
          )}
        />
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormInput label={t("menuForm.streetAndNumber")}>
              <Input {...field} />
            </FormInput>
          )}
        />
        <FormField
          control={form.control}
          name="contactPhoneNumber"
          render={({ field }) => (
            <FormInput label={t("menuForm.phoneNumber")}>
              <Input {...field} />
            </FormInput>
          )}
        />
        <FormField
          control={form.control}
          name="currencySymbol"
          render={({ field }) => (
            <FormInput label={t("menuForm.currencySymbol")}>
              <Input {...field} placeholder="$, €, £, MAD..." />
            </FormInput>
          )}
        />
        <Button loading={form.formState.isSubmitting}>
          {t("menuForm.save")}
        </Button>
      </form>
    </Form>
  );
};
