"use client";

import { useForm } from "react-hook-form";
import { Button } from "~/components/ui/button";
import { Form, FormField } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { FormInput } from "~/components/FormInput/FormInput";
import { api } from "~/trpc/react";
import { useToast } from "~/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

interface DeliveryPriceFormValues {
  deliveryPrice: number | null;
}

export const DeliveryPriceForm = ({
  menuId,
  defaultPrice,
  currencySymbol,
  onChange,
  value,
  hideSubmit = false,
}: {
  menuId?: string;
  defaultPrice?: number | null;
  currencySymbol: string;
  onChange?: (price: number | null) => void;
  value?: number | null;
  hideSubmit?: boolean;
}) => {
  const { t } = useTranslation();
  const { toast } = useToast();

  const form = useForm<DeliveryPriceFormValues>({
    defaultValues: {
      deliveryPrice: value !== undefined ? value : defaultPrice ?? null,
    },
    values: value !== undefined ? { deliveryPrice: value } : undefined,
  });

  const { mutateAsync, isLoading } =
    api.menus.updateDeliveryPrice.useMutation();

  const onSubmit = async (values: DeliveryPriceFormValues) => {
    if (onChange) {
      onChange(values.deliveryPrice);
      return;
    }
    if (!menuId) return;

    try {
      await mutateAsync({
        menuId,
        deliveryPrice: values.deliveryPrice,
      });
      toast({
        title: t("deliveryPriceForm.savedTitle", "Delivery price saved"),
        description: t(
          "deliveryPriceForm.savedDescription",
          "Delivery price has been updated.",
        ),
      });
    } catch (e) {
      toast({
        title: t("toastCommon.errorTitle"),
        description: t("toastCommon.errorDescription"),
        variant: "destructive",
      });
    }
  };

  // Sync for controlled mode
  useEffect(() => {
    if (onChange) {
      const sub = form.watch((val) => {
        // Check undefined to allow null
        if (val.deliveryPrice !== undefined) onChange(val.deliveryPrice);
      });
      return () => sub.unsubscribe();
    }
  }, [form, onChange]);

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <div className="rounded-lg border bg-card p-4 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
              <svg
                className="h-4 w-4 text-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H19.5m-12.75 0h5.25m-5.25 0V6.375c0-.621.504-1.125 1.125-1.125h3.026a1.5 1.5 0 011.06.44l1.19 1.189a1.5 1.5 0 01.44 1.06v6.786"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">
                {t("deliveryPriceForm.title", "Delivery Price")}
              </h3>
              <p className="text-xs text-muted-foreground">
                {t(
                  "deliveryPriceForm.description",
                  "Set your delivery fee (leave empty if no delivery).",
                )}
              </p>
            </div>
          </div>

          <FormField
            control={form.control}
            name="deliveryPrice"
            render={({ field }) => (
              <FormInput>
                <div className="flex items-center gap-2">
                  <div className="flex h-10 items-center rounded-md border bg-muted px-3 text-sm font-medium">
                    {currencySymbol}
                  </div>
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    className="w-32"
                    {...field}
                    value={field.value ?? ""}
                    onChange={(e) => {
                      const inputValue = e.target.value;
                      field.onChange(
                        inputValue === "" ? null : parseFloat(inputValue),
                      );
                    }}
                  />
                </div>
              </FormInput>
            )}
          />

          {!hideSubmit && (
            <Button type="submit" className="mt-4 w-full" disabled={isLoading}>
              {isLoading
                ? t("deliveryPriceForm.saving", "Saving...")
                : t("deliveryPriceForm.save", "Save")}
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
};
