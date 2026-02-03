"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "~/components/ui/button";
import { EditableImage } from "~/components/EditableImage/EditableImage";
import Image from "next/image";
import { type WizardData } from "../RestaurantWizard";

interface BrandingStepProps {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
  onNext: () => void;
  onBack: () => void;
  isLastStep: boolean;
  isSubmitting: boolean;
}

export const BrandingStep = ({ data, updateData, onNext, onBack, isLastStep, isSubmitting }: BrandingStepProps) => {
  const { t } = useTranslation();
  
  // Local state for previews
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  // Initialize previews from prop data
  useEffect(() => {
    if (data.branding.logo) {
      setLogoPreview(URL.createObjectURL(data.branding.logo));
    }
    if (data.branding.cover) {
        setCoverPreview(URL.createObjectURL(data.branding.cover));
    }
    // Cleanup URLs on unmount to avoid memory leaks? 
    // Ideally yes, but tricky in this simple effect.
  }, []);

  const handleBackgroundUpdate = async (file: Blob) => {
    // Cast Blob to File if needed, or just store Blob. The upload util takes Blob.
    const f = file as File; 
    setCoverPreview(URL.createObjectURL(f));
    updateData({
        branding: {
            ...data.branding,
            cover: f
        }
    });
  };

  const handleLogoUpdate = async (file: Blob) => {
    const f = file as File;
    setLogoPreview(URL.createObjectURL(f));
    updateData({
        branding: {
            ...data.branding,
            logo: f
        }
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">{t("wizard.branding.cover", "Cover Image")}</h3>
          <p className="text-sm text-muted-foreground">{t("wizard.branding.coverDesc", "This will be the background of your menu.")}</p>
        </div>
        
        <div className="relative aspect-[2/1] h-[200px] w-full overflow-hidden rounded-xl border bg-slate-100">
          <EditableImage
            onImageSelected={handleBackgroundUpdate}
            aspectRatio={2.5}
            className="h-full w-full"
            isEditing={!isSubmitting} // Disable editing if submitting
          >
            {coverPreview ? (
              <Image
                src={coverPreview}
                fill
                alt="Background"
                className="object-cover"
              />
            ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                {t("restaurantDashboard.addCover", "Add Cover Image")}
                </div>
            )}
          </EditableImage>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">{t("wizard.branding.logo", "Restaurant Logo")}</h3>
          <p className="text-sm text-muted-foreground">{t("wizard.branding.logoDesc", "Your brand logo or icon.")}</p>
        </div>

        <div className="relative h-32 w-32 overflow-hidden rounded-xl border bg-slate-100">
            <EditableImage
            onImageSelected={handleLogoUpdate}
            aspectRatio={1}
            circleCrop
            isEditing={!isSubmitting}
            >
            {logoPreview ? (
                <Image
                src={logoPreview}
                fill
                alt="Logo"
                className="object-cover"
                />
            ) : (
                <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-muted-foreground">
                    ?
                </div>
            )}
            </EditableImage>
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onBack} disabled={isSubmitting}>
          {t("wizard.back", "Back")}
        </Button>
        <Button onClick={onNext} disabled={isSubmitting}>
          {isLastStep ? t("wizard.finish", "Finish") : t("wizard.next", "Next Step")}
        </Button>
      </div>
    </div>
  );
};
