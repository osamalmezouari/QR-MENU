"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  redirect,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useUser } from "~/providers/AuthProvider/AuthProvider";
import { fileToBase64 } from "~/utils/fileToBase64";
import {
  generateCoverImagePath,
  generateLogoImagePath,
} from "~/server/supabase/storagePaths";
import { getImageUrl } from "~/utils/imageUrl";
import { EditableImage } from "~/components/EditableImage/EditableImage";
import { Icons } from "~/components/Icons";
import { LoadingScreen } from "~/components/Loading";
import { Button } from "~/components/ui/button";
import { useToast } from "~/components/ui/use-toast";
import { api } from "~/trpc/react";
import { getBaseUrl } from "~/utils/getBaseUrl";
import { DefaultLanguagesSelector } from "./molecules/DefaultLanguageSelector/DefaultLanguageSelector";
import { getDefaultLanguage } from "~/utils/getDefaultLanguage";
import { LanguagesSelector } from "./molecules/LanguagesSelector/LanguagesSelector";
import { useTranslation } from "react-i18next";
import QRCode from "qrcode.react";
import { SocialMediaHandlesForm } from "./molecules/SocialMediaHandles/SocialMediaHandles";
import { BusinessHoursForm } from "./molecules/BusinessHoursForm/BusinessHoursForm";
import { DeliveryPriceForm } from "./molecules/BusinessHoursForm/DeliveryPriceForm";
import { MenuForm } from "~/components/MenuForm/MenuForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { Copy } from "lucide-react";

export const RestaurantDashboard = ({
  params: { slug },
}: {
  params: { slug: string };
}) => {
  const { data, error, isLoading, refetch } = api.menus.getMenuBySlug.useQuery({
    slug,
  });
  const { user } = useUser();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useTranslation();

  const activeTab = searchParams.get("tab") || "overview";

  const handleTabChange = (value: string) => {
    router.push(`${pathname}?tab=${value}`);
  };
  const { mutateAsync: publishMenu } = api.menus.publishMenu.useMutation();
  const { mutateAsync: unpublishMenu } = api.menus.unpublishMenu.useMutation();
  const { mutateAsync: updateBgImage } =
    api.menus.updateMenuBackgroundImg.useMutation();
  const { mutateAsync: updateLogoImage } =
    api.menus.updateMenuLogoImg.useMutation();
  const { mutateAsync: uploadImage } = api.menus.uploadImage.useMutation();

  const handleTogglePublish = async () => {
    if (!data) return;

    if (data.isPublished) {
      await unpublishMenu({ menuId: data.id });
      toast({
        title: t("restaurantDashboard.menuUnpublishedNotification"),
        description: t(
          "restaurantDashboard.menuUnpublishedNotificationDescription",
        ),
      });
    } else {
      await publishMenu({ menuId: data.id });
      toast({
        title: t("restaurantDashboard.menuPublishedNotification"),
        description: t(
          "restaurantDashboard.menuPublishedNotificationDescription",
        ),
      });
    }
    void refetch();
  };

  const handleBackgroundUpdate = async (file: Blob) => {
    if (!data || !user) return;
    try {
      const base64Data = await fileToBase64(file);
      const imagePath = generateCoverImagePath({ restaurantId: data.id });
      const { path } = await uploadImage({ base64Data, path: imagePath });

      await updateBgImage({
        menuId: data.id,
        backgroundImgPath: path ?? null,
      });

      toast({
        title: t("common.success", "Success"),
        description: t(
          "restaurantDashboard.backgroundUpdated",
          "Background image updated successfully",
        ),
      });
      void refetch();
    } catch (e) {
      console.error(e);
      toast({
        title: t("common.error", "Error"),
        description: t(
          "restaurantDashboard.updateFailed",
          "Failed to update image",
        ),
        variant: "destructive",
      });
    }
  };

  const handleLogoUpdate = async (file: Blob) => {
    if (!data || !user) return;
    try {
      const base64Data = await fileToBase64(file);
      const imagePath = generateLogoImagePath({ restaurantId: data.id });
      const { path } = await uploadImage({ base64Data, path: imagePath });

      await updateLogoImage({
        menuId: data.id,
        logoImgPath: path ?? null,
      });

      toast({
        title: t("common.success", "Success"),
        description: t(
          "restaurantDashboard.logoUpdated",
          "Logo updated successfully",
        ),
      });
      void refetch();
    } catch (e) {
      console.error(e);
      toast({
        title: t("common.error", "Error"),
        description: t(
          "restaurantDashboard.updateFailed",
          "Failed to update image",
        ),
        variant: "destructive",
      });
    }
  };

  if (isLoading) return <LoadingScreen />;

  if (error) {
    toast({
      title: "Error",
      description: t("restaurantDashboard.menuNotFound"),
      variant: "destructive",
    });
    redirect("/dashboard");
  }

  return (
    <div className="mt-6 flex w-full max-w-3xl flex-col gap-6">
      <div className="relative aspect-[2/1] h-[200px]">
        <EditableImage
          onImageSelected={handleBackgroundUpdate}
          aspectRatio={2.5}
          className="overflow-hidden rounded-xl"
        >
          {getImageUrl(data.backgroundImageUrl) ? (
            <Image
              src={getImageUrl(data.backgroundImageUrl)!}
              fill
              alt="Background image"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-slate-100 text-muted-foreground">
              {t("restaurantDashboard.addCover", "Add Cover Image")}
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </EditableImage>
      </div>

      {/* Tabs Layout */}
      <Tabs
        value={activeTab}
        onValueChange={handleTabChange}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="overview">{t("sidebar.overview")}</TabsTrigger>
          <TabsTrigger value="settings">{t("sidebar.settings")}</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="mt-6 space-y-6">
          {/* Restaurant Info Card */}
          <div className="rounded-xl border bg-card p-4">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {/* Left: Logo + Info */}
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-4 border-background shadow-md">
                  <EditableImage
                    onImageSelected={handleLogoUpdate}
                    aspectRatio={1}
                    circleCrop
                  >
                    {getImageUrl(data.logoImageUrl) ? (
                      <Image
                        src={getImageUrl(data.logoImageUrl)!}
                        fill
                        alt="Logo image"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-primary/10 text-2xl font-bold text-primary">
                        {data.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </EditableImage>
                </div>
                <div className="flex flex-col gap-1">
                  <h1 className="text-2xl font-bold">{data.name}</h1>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Icons.map className="h-4 w-4" />
                    <span className="text-sm">
                      {data.address}, {data.city}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Status + Actions */}
              <div className="flex flex-col items-center gap-3 md:flex-row">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      data.isPublished ? "bg-green-500" : "bg-gray-400"
                    }`}
                  />
                  <span
                    className={
                      data.isPublished
                        ? "text-green-600"
                        : "text-muted-foreground"
                    }
                  >
                    {data.isPublished
                      ? t("restaurantDashboard.menuPublished", "Published")
                      : t(
                          "restaurantDashboard.menuNotPublished",
                          "Not Published",
                        )}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="lg"
                    onClick={handleTogglePublish}
                    variant={data.isPublished ? "destructive" : "default"}
                    className="shadow-sm"
                  >
                    {data.isPublished
                      ? t("restaurantDashboard.unpublish")
                      : t("restaurantDashboard.publish")}
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code Section - Inline */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="mb-4 font-semibold">
                {t("restaurantDashboard.yourQRCode", "Your QR Code")}
              </h3>
              <div className="flex flex-col items-center gap-4 text-center">
                <div
                  className="rounded-lg bg-white p-4 shadow-sm"
                  id="qr-code-container"
                >
                  <QRCode
                    size={150}
                    value={`${getBaseUrl()}/menu/${data.slug}`}
                  />
                </div>
                <div className="flex w-full gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `${getBaseUrl()}/menu/${data.slug}`,
                      );
                      toast({
                        title: t(
                          "restaurantDashboard.linkCopied",
                          "Link copied!",
                        ),
                        description: t(
                          "restaurantDashboard.linkCopiedDesc",
                          "Menu URL copied to clipboard",
                        ),
                      });
                    }}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    {t("restaurantDashboard.copyLink", "Copy Link")}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const container =
                        document.getElementById("qr-code-container");
                      const canvas = container?.querySelector("canvas");
                      if (canvas) {
                        const link = document.createElement("a");
                        link.download = `${data.slug}-qr-code.png`;
                        link.href = canvas.toDataURL("image/png");
                        link.click();
                        toast({
                          title: t(
                            "restaurantDashboard.qrDownloaded",
                            "QR Downloaded!",
                          ),
                          description: t(
                            "restaurantDashboard.qrDownloadedDesc",
                            "QR code saved as PNG",
                          ),
                        });
                      }
                    }}
                  >
                    <Icons.download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Link
                href={`/menu/${data.slug}`}
                target="_blank"
                className="flex-1"
              >
                <div className="group flex h-full flex-col justify-center gap-2 rounded-xl border bg-card p-6 shadow-sm transition-all hover:border-primary hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icons.menuSquare className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {t("restaurantDashboard.menuPreview")}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {t(
                          "restaurantDashboard.viewLiveMenu",
                          "View your live menu",
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>

              <Link href={`/menu/manage/${slug}/menu`} className="flex-1">
                <div className="group flex h-full flex-col justify-center gap-2 rounded-xl border bg-card p-6 shadow-sm transition-all hover:border-primary hover:shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <Icons.edit className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">
                        {t("restaurantDashboard.manageMenu")}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {t(
                          "restaurantDashboard.editDishes",
                          "Edit dishes & categories",
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="mt-6 space-y-6">
          <MenuForm
            defaultValues={{
              address: data.address,
              city: data.city,
              name: data.name,
              contactPhoneNumber: data.contactNumber || undefined,
              id: data.id,
              backgroundImgUrl: data.backgroundImageUrl || undefined,
              logoImgUrl: data.logoImageUrl || undefined,
              currencySymbol: data.currencySymbol,
            }}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-lg border bg-card p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Icons.languages className="h-4 w-4 text-primary" />
                </div>
                <h3 className="font-semibold">
                  {t("restaurantDashboard.availableLanguages")}
                </h3>
              </div>
              <LanguagesSelector
                menuId={data.id}
                initialLanguages={data.menuLanguages.map(
                  (lang) => lang.languageId,
                )}
              />
            </div>

            <div className="rounded-lg border bg-card p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Icons.globe className="h-4 w-4 text-primary" />
                </div>
                <h3 className="font-semibold">
                  {t("restaurantDashboard.defaultLanguage")}
                </h3>
              </div>
              <DefaultLanguagesSelector
                menuId={data.id}
                initialDefaultLanguage={
                  getDefaultLanguage(data.menuLanguages).languageId
                }
              />
            </div>
          </div>

          <SocialMediaHandlesForm
            menuId={data.id}
            defaultValues={{
              facebookUrl: data.facebookUrl ?? "",
              instagramUrl: data.instagramUrl ?? "",
              googleReviewUrl: data.googleReviewUrl ?? "",
            }}
          />
          <DeliveryPriceForm
            menuId={data.id}
            defaultPrice={data.deliveryPrice}
            currencySymbol={data.currencySymbol}
          />
          <BusinessHoursForm
            menuId={data.id}
            defaultHours={data.businessHours}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};
