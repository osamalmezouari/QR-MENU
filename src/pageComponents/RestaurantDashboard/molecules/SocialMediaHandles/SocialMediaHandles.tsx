import { useForm } from "react-hook-form";
import { FormInput } from "~/components/FormInput/FormInput";
import { Icons } from "~/components/Icons";
import { Button } from "~/components/ui/button";
import { Form, FormField } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { GoogleReviewGuideButton } from "../GoogleReviewGuideButton/GoogleReviewGuideButton";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "~/trpc/react";
import { useToast } from "~/components/ui/use-toast";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import {
  type SocialMediaFormValues,
  socialMediaValidationSchema,
} from "./SocialMediaHandles.schema";

export const SocialMediaHandlesForm = ({
  defaultValues,
  menuId,
  onChange,
  value,
  hideSubmit = false,
}: {
  defaultValues?: SocialMediaFormValues;
  menuId?: string;
  onChange?: (values: SocialMediaFormValues) => void;
  value?: SocialMediaFormValues;
  hideSubmit?: boolean;
}) => {
  const { t } = useTranslation();
  const form = useForm<SocialMediaFormValues>({
    defaultValues: {
      facebookUrl: "",
      instagramUrl: "",
      googleReviewUrl: "",
      ...defaultValues,
      ...value
    },
    values: value ? value : undefined,
    resolver: zodResolver(socialMediaValidationSchema),
  });
  const { mutateAsync, isLoading } = api.menus.updateMenuSocials.useMutation();
  const { toast } = useToast();
  const onSubmit = async (values: SocialMediaFormValues) => {
    if (onChange) {
        onChange(values);
        return;
    }
    if (!menuId) return;

    try {
      await mutateAsync({ ...values, menuId });
      toast({
        title: t("socialMediaForm.updatedToastTitle"),
        description: t("socialMediaForm.updatedToastDescription"),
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
            // Need to cast or check fields
             onChange(val as SocialMediaFormValues);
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
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">{t("socialMediaForm.title")}</h3>
              <p className="text-xs text-muted-foreground">
                {t("socialMediaForm.description")}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <FormField
              control={form.control}
              name="facebookUrl"
              render={({ field }) => (
                <FormInput className="w-full" messageClassName="text-xs">
                  <div className="flex items-center gap-3 rounded-lg border bg-background p-2 transition-colors focus-within:border-primary">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-100">
                      <Icons.facebook className="h-5 w-5 text-blue-600" />
                    </div>
                    <Input
                      {...field}
                      placeholder={t("socialMediaForm.facebookPlaceholder")}
                      className="h-9 flex-1 border-0 bg-transparent p-0 focus-visible:ring-0"
                    />
                  </div>
                </FormInput>
              )}
            />

            <FormField
              control={form.control}
              name="instagramUrl"
              render={({ field }) => (
                <FormInput className="w-full" messageClassName="text-xs">
                  <div className="flex items-center gap-3 rounded-lg border bg-background p-2 transition-colors focus-within:border-primary">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-purple-100 to-pink-100">
                      <Icons.instagram className="h-5 w-5 text-pink-600" />
                    </div>
                    <Input
                      {...field}
                      placeholder={t("socialMediaForm.instagramPlaceholder")}
                      className="h-9 flex-1 border-0 bg-transparent p-0 focus-visible:ring-0"
                    />
                  </div>
                </FormInput>
              )}
            />

            <FormField
              control={form.control}
              name="googleReviewUrl"
              render={({ field }) => (
                <FormInput className="w-full" messageClassName="text-xs">
                  <div className="flex items-center gap-3 rounded-lg border bg-background p-2 transition-colors focus-within:border-primary">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-green-100">
                      <Icons.google className="h-5 w-5" />
                    </div>
                    <Input
                      {...field}
                      placeholder={t("socialMediaForm.googlePlaceholder")}
                      className="h-9 flex-1 border-0 bg-transparent p-0 focus-visible:ring-0"
                    />
                    <GoogleReviewGuideButton />
                  </div>
                </FormInput>
              )}
            />
          </div>

          {!hideSubmit && (
          <Button type="submit" className="mt-4 w-full" disabled={isLoading}>
            {isLoading
              ? t("socialMediaForm.saving", "Saving...")
              : t("socialMediaForm.save")}
          </Button>
          )}
        </div>
      </form>
    </Form>
  );
};
