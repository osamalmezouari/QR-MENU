import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { redirect, useRouter } from "next/navigation";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog";

export const RestaurantDashboard = ({
  params: { slug },
}: {
  params: { slug: string };
}) => {
  const { data, error, isLoading } = api.menus.getMenuBySlug.useQuery({ slug });
  const { toast } = useToast();
  const router = useRouter();
  const { t } = useTranslation();
  const { mutateAsync: publishMenu } = api.menus.publishMenu.useMutation();
  const { mutateAsync: unpublishMenu } = api.menus.unpublishMenu.useMutation();
  const [isQRDialogOpen, setIsQRDialogOpen] = useState(false);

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
        {data.backgroundImageUrl && (
          <Image
            src={data.backgroundImageUrl}
            fill
            alt="Background image"
            className="rounded-xl object-cover"
          />
        )}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Restaurant Info Card */}
      <div className="mx-4 mt-4 rounded-xl border bg-card p-4 md:mx-0">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Left: Logo + Info */}
          <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-4 border-background shadow-md">
              {data.logoImageUrl && (
                <Image
                  src={data.logoImageUrl}
                  fill
                  alt="Logo image"
                  className="object-cover"
                />
              )}
            </div>
            {/* Name & Address */}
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
            {/* Status Indicator */}
            <div className="flex items-center gap-2 text-sm font-medium">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  data.isPublished ? "bg-green-500" : "bg-gray-400"
                }`}
              />
              <span
                className={
                  data.isPublished ? "text-green-600" : "text-muted-foreground"
                }
              >
                {data.isPublished
                  ? t("restaurantDashboard.menuPublished", "Published")
                  : t("restaurantDashboard.menuNotPublished", "Not Published")}
              </span>
            </div>

            {/* QR + Publish Button */}
            <div className="flex items-center gap-2">
              {/* Small QR Code */}
              <button
                onClick={() => setIsQRDialogOpen(true)}
                className="rounded-lg border-2 border-muted bg-white p-1.5 transition-all hover:border-primary hover:shadow-md"
                title={t("restaurantDashboard.viewQRCode", "View QR Code")}
              >
                <QRCode size={40} value={`${getBaseUrl()}/menu/${data.slug}`} />
              </button>
              {/* Publish/Unpublish Button */}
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

      {/* QR Code Dialog */}
      <Dialog open={isQRDialogOpen} onOpenChange={setIsQRDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center">
              {t("restaurantDashboard.yourQRCode", "Your QR Code")}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <div
              id="qr-code-container"
              className="rounded-lg border bg-white p-4"
            >
              <QRCode size={200} value={`${getBaseUrl()}/menu/${data.slug}`} />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              {t(
                "restaurantDashboard.scanQRCode",
                "Scan this QR code to view your menu",
              )}
            </p>
            <div className="flex w-full gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  navigator.clipboard.writeText(
                    `${getBaseUrl()}/menu/${data.slug}`,
                  );
                  toast({
                    title: t("restaurantDashboard.linkCopied", "Link copied!"),
                    description: t(
                      "restaurantDashboard.linkCopiedDesc",
                      "Menu URL copied to clipboard",
                    ),
                  });
                }}
              >
                <svg
                  className="mr-2 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                {t("restaurantDashboard.copyLink", "Copy Link")}
              </Button>
              <Button
                variant="outline"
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
                title={t("restaurantDashboard.downloadQR", "Download QR Code")}
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link href={`/menu/${data.slug}`} target="_blank">
          <div className="group flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:border-primary hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
              <Icons.menuSquare className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-foreground">
                {t("restaurantDashboard.menuPreview")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("restaurantDashboard.viewLiveMenu", "View your live menu")}
              </p>
            </div>
          </div>
        </Link>
        <Link href={`/menu/manage/${slug}/menu`} target="_blank">
          <div className="group flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:border-primary hover:shadow-md">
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
        </Link>
      </div>

      <div className=" flex w-full flex-col gap-6">
        {/* Language Settings Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Available Languages Card */}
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

          {/* Default Language Card */}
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

        {/* Social Media Form */}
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
        <BusinessHoursForm menuId={data.id} defaultHours={data.businessHours} />
      </div>
    </div>
  );
};
