"use client";

import { useForm } from "react-hook-form";
import { Button } from "~/components/ui/button";
import { Form } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Switch } from "~/components/ui/switch";
import { api } from "~/trpc/react";
import { useToast } from "~/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

interface BusinessHour {
  dayOfWeek: number;
  openTime: string | null;
  closeTime: string | null;
  isClosed: boolean;
}

interface BusinessHoursFormValues {
  hours: BusinessHour[];
}

export const BusinessHoursForm = ({
  menuId,
  defaultHours,
  onChange,
  value,
  hideSubmit = false,
}: {
  menuId?: string;
  defaultHours?: BusinessHour[];
  onChange?: (hours: BusinessHour[]) => void;
  value?: BusinessHour[];
  hideSubmit?: boolean;
}) => {
  const { t } = useTranslation();
  const { toast } = useToast();

  // Initialize with default hours or create empty hours for all days
  const initialHours: BusinessHour[] = DAY_NAMES.map((_, index) => {
    const existing = defaultHours?.find((h) => h.dayOfWeek === index);
    return (
      existing || {
        dayOfWeek: index,
        openTime: "09:00",
        closeTime: "22:00",
        isClosed: false,
      }
    );
  });

  const hoursToUse = value && value.length > 0 ? value : initialHours;

  const form = useForm<BusinessHoursFormValues>({
    defaultValues: {
      hours: hoursToUse,
    },
    values: value && value.length > 0 ? { hours: value } : undefined,
  });

  const { mutateAsync, isLoading } =
    api.menus.upsertBusinessHours.useMutation();

  const onSubmit = async (values: BusinessHoursFormValues) => {
    // If onChange is present, delegate to parent only.
    // If menuId is present, we might still want to allow saving?
    // Usually if controlled (onChange), we don't save here.
    if (onChange) {
      onChange(values.hours);
      return;
    }

    if (!menuId) return;

    try {
      await mutateAsync({
        menuId,
        hours: values.hours.map((h) => ({
          dayOfWeek: h.dayOfWeek,
          openTime: h.isClosed ? null : h.openTime,
          closeTime: h.isClosed ? null : h.closeTime,
          isClosed: h.isClosed,
        })),
      });
      toast({
        title: t("businessHoursForm.savedTitle", "Hours saved"),
        description: t(
          "businessHoursForm.savedDescription",
          "Business hours have been updated.",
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

  const hours = form.watch("hours");

  // Propagate changes if controlled
  // We can use generic form change handler or just rely on submit/next in wizard.
  // However, for immediate feedback or state consistency, using onChange inside effects/watch is better?
  // But doing it on every keystroke might be perf heavy.
  // Let's rely on the form submission (triggered via ref or just on "onSubmit" if we had a button).
  // BUT the wizard "onNext" is outside.
  // So we need to sync state continuously OR trigger submit from outside.
  // Syncing on change is easiest for "Next" button validation.
  useEffect(() => {
    if (onChange) {
      const subscription = form.watch((formValue) => {
        if (formValue.hours) onChange(formValue.hours as BusinessHour[]);
      });
      return () => subscription.unsubscribe();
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
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">
                  {t("businessHoursForm.title", "Business Hours")}
                </h3>
                {!hideSubmit &&
                  (!defaultHours || defaultHours.length === 0) && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                      {t("businessHoursForm.notSaved", "Not Saved")}
                    </span>
                  )}
              </div>
              <p className="text-xs text-muted-foreground">
                {t(
                  "businessHoursForm.description",
                  "Set your opening and closing hours for each day.",
                )}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {DAY_NAMES.map((dayName, index) => {
              const isClosed = hours[index]?.isClosed ?? false;

              return (
                <div
                  key={index}
                  className={`flex items-center justify-between rounded-lg border p-3 transition-colors ${
                    isClosed ? "bg-muted/50" : "bg-background"
                  }`}
                >
                  {/* Day Name - Left */}
                  <span className="w-24 text-sm font-medium">{dayName}</span>

                  {/* Time Inputs - Center */}
                  <div className="flex flex-1 items-center justify-center gap-2">
                    {!isClosed ? (
                      <>
                        <Input
                          type="time"
                          className="h-8 w-[110px] text-sm"
                          {...form.register(`hours.${index}.openTime`)}
                        />
                        <span className="text-xs text-muted-foreground">
                          to
                        </span>
                        <Input
                          type="time"
                          className="h-8 w-[110px] text-sm"
                          {...form.register(`hours.${index}.closeTime`)}
                        />
                      </>
                    ) : (
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </div>

                  {/* Open/Close Toggle - Right */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`min-w-[50px] text-right text-xs ${
                        isClosed
                          ? "font-medium text-destructive"
                          : "text-green-600"
                      }`}
                    >
                      {isClosed
                        ? t("businessHoursForm.closed", "Closed")
                        : t("businessHoursForm.open", "Open")}
                    </span>
                    <Switch
                      checked={!isClosed}
                      onCheckedChange={(checked) => {
                        form.setValue(`hours.${index}.isClosed`, !checked);
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {!hideSubmit && (
            <Button type="submit" className="mt-4 w-full" disabled={isLoading}>
              {isLoading
                ? t("businessHoursForm.saving", "Saving...")
                : t("businessHoursForm.save", "Save Hours")}
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
};
