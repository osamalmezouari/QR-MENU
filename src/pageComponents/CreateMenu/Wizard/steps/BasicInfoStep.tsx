"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { Button } from "~/components/ui/button";
import { Form, FormField } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { FormInput } from "~/components/FormInput/FormInput";
import {
  type UpsertMenuFormValues,
  menuValidationSchema,
} from "~/components/MenuForm/MenuForm.schema";
import { type WizardData } from "../RestaurantWizard";

interface BasicInfoStepProps {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
  onNext: () => void;
  // Unused but passed by parent
  onBack: () => void;
  isLastStep: boolean;
  isSubmitting: boolean;
}

export const BasicInfoStep = ({ data, updateData, onNext }: BasicInfoStepProps) => {
  const { t } = useTranslation();

  const form = useForm<UpsertMenuFormValues>({
    defaultValues: data.basicInfo,
    resolver: zodResolver(menuValidationSchema),
  });

  const onSubmit = (values: UpsertMenuFormValues) => {
    updateData({ basicInfo: values });
    onNext();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex w-full flex-col gap-6">
        <div className="grid gap-6 md:grid-cols-2">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormInput label={t("menuForm.nameOfRestaurant")}>
                <Input {...field} placeholder="e.g. Tasty Burger" />
                </FormInput>
            )}
            />
            <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
                <FormInput label={t("menuForm.city")}>
                <Input {...field} placeholder="e.g. New York" />
                </FormInput>
            )}
            />
        </div>

        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormInput label={t("menuForm.streetAndNumber")}>
              <Input {...field} placeholder="e.g. 123 Main St" />
            </FormInput>
          )}
        />

        <div className="grid gap-6 md:grid-cols-2">
            <FormField
            control={form.control}
            name="contactPhoneNumber"
            render={({ field }) => (
                <FormInput label={t("menuForm.phoneNumber")}>
                <Input {...field} placeholder="+1 234 567 890" />
                </FormInput>
            )}
            />
            <FormField
            control={form.control}
            name="currencySymbol"
            render={({ field }) => (
                <FormInput label={t("menuForm.currencySymbol")}>
                <Input {...field} placeholder="$, €, £..." />
                </FormInput>
            )}
            />
        </div>

        <div className="flex justify-end pt-4">
          <Button type="submit" size="lg">
            {t("wizard.next", "Next Step")}
          </Button>
        </div>
      </form>
    </Form>
  );
};
