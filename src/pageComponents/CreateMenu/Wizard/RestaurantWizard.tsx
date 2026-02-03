"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BasicInfoStep } from "./steps/BasicInfoStep";
import { BrandingStep } from "./steps/BrandingStep";
import { BusinessHoursStep } from "./steps/HoursStep";
import { AdditionalInfoStep } from "./steps/AdditionalInfoStep";
import { LanguagesStep } from "./steps/LanguagesStep";
import { useRouter } from "next/navigation";
import { Progress } from "~/components/ui/progress";
import { type UpsertMenuFormValues } from "~/components/MenuForm/MenuForm.schema";
import { type SocialMediaFormValues } from "~/pageComponents/RestaurantDashboard/molecules/SocialMediaHandles/SocialMediaHandles.schema";
import { api } from "~/trpc/react";
import { fileToBase64 } from "~/utils/fileToBase64";
import { generateCoverImagePath, generateLogoImagePath } from "~/server/supabase/storagePaths";
import { useToast } from "~/components/ui/use-toast";

// Define the shape of our wizard state
export interface WizardData {
  basicInfo: UpsertMenuFormValues;
  branding: {
    logo: File | null;
    cover: File | null;
  };
  languages: {
    selected: string[];
    default: string | null;
  };
  hours: {
    dayOfWeek: number;
    openTime: string | null;
    closeTime: string | null;
    isClosed: boolean;
  }[];
  additionalInfo: {
    deliveryPrice: number | null;
    socials: SocialMediaFormValues;
  };
}

const INITIAL_DATA: WizardData = {
  basicInfo: {
    name: "",
    city: "",
    address: "",
    contactPhoneNumber: "",
    currencySymbol: "$",
  },
  branding: {
    logo: null,
    cover: null,
  },
  languages: {
    selected: [],
    default: null,
  },
  hours: [], // Empty implies default or not set
  additionalInfo: {
    deliveryPrice: null,
    socials: {
      facebookUrl: "",
      instagramUrl: "",
      googleReviewUrl: "",
    },
  },
};

export const RestaurantWizard = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState<WizardData>(INITIAL_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Mutations
  const { mutateAsync: createRestaurant } = api.menus.createFullRestaurant.useMutation();
  const { mutateAsync: uploadImage } = api.menus.uploadImage.useMutation();

  const updateData = (partial: Partial<WizardData>) => {
    setData((prev) => ({ ...prev, ...partial }));
  };

  const steps = [
    {
      title: t("wizard.step.basicInfo", "Basic Info"),
      component: BasicInfoStep,
    },
    {
      title: t("wizard.step.branding", "Branding"),
      component: BrandingStep,
    },
    {
      title: t("wizard.step.languages", "Languages"),
      component: LanguagesStep,
    },
    {
      title: t("wizard.step.hours", "Business Hours"),
      component: BusinessHoursStep,
    },
    {
      title: t("wizard.step.additional", "Additional Info"),
      component: AdditionalInfoStep,
    },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleFinish();
    }
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    try {
      // 1. Upload Images if they exist
      // We need a temporary ID for path generation or just use a random one?
      // Storage paths usually require an ID. "restaurantId" is in the path.
      // BUT we don't have the ID yet! 
      // Solution: We can generate a UUID locally or let `createFullRestaurant` handle it?
      // `createFullRestaurant` creates the menu.
      // Maybe we can pass the base64 of images to `createFullRestaurant` and let the server handle upload? 
      // Current `menus.ts` upload logic is separate.
      // 
      // Alternative: Generate a random UUID here to use for storage paths. 
      // The images will be stored at `menus/{randomUUID}/...`
      // But the database record ID will be different if we let Prisma/DB generate it.
      // IF we use `uuid` in Prisma schema (default uuid()), we CAN'T easily predict it unless we pass it in.
      // Luckily `upsertMenu` (and our new create) allows passing ID! 
      // So let's generate a UUID here.
      
      const tempId = crypto.randomUUID(); 
      
      let logoPath: string | null = null;
      let coverPath: string | null = null;

      if (data.branding.logo) {
        const base64 = await fileToBase64(data.branding.logo);
        const path = generateLogoImagePath({ restaurantId: tempId });
        const res = await uploadImage({ base64Data: base64, path });
        logoPath = res.path;
      }
      
      if (data.branding.cover) {
        const base64 = await fileToBase64(data.branding.cover);
        const path = generateCoverImagePath({ restaurantId: tempId });
        const res = await uploadImage({ base64Data: base64, path });
        coverPath = res.path;
      }

      // 2. Submit all data
      const newMenu = await createRestaurant({
        menu: { ...data.basicInfo, id: tempId }, // Pass the ID we generated
        hours: data.hours,
        languageIds: data.languages.selected,
        defaultLanguageId: data.languages.default || undefined,
        socials: {
            facebookUrl: data.additionalInfo.socials.facebookUrl || undefined,
            instagramUrl: data.additionalInfo.socials.instagramUrl || undefined,
            googleReviewUrl: data.additionalInfo.socials.googleReviewUrl || undefined,
        },
        deliveryPrice: data.additionalInfo.deliveryPrice,
        imagePaths: {
            logo: logoPath,
            cover: coverPath
        }
      });

      toast({
        title: t("common.success", "Success"),
        description: t("wizard.completed", "Restaurant created successfully!"),
      });

      router.push(`/menu/manage/${newMenu.slug}/restaurant`);

    } catch (error: any) {
      console.error(error);
      toast({
        title: t("common.error", "Error"),
        description: error.message || t("common.errorGeneric", "Something went wrong"),
        variant: "destructive",
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  const CurrentStepComponent = steps[currentStep]!.component;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="flex w-full max-w-3xl flex-col gap-6 rounded-xl border bg-card p-6 shadow-sm md:mx-auto">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-muted-foreground">
          <span>
            {t("wizard.step", "Step")} {currentStep + 1} {t("wizard.of", "of")}{" "}
            {steps.length}
          </span>
          <span>{steps[currentStep]!.title as string}</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Step Content */}
      <div className="mt-4">
        <CurrentStepComponent
          data={data}
          updateData={updateData}
          onNext={handleNext}
          onBack={() => setCurrentStep((prev) => prev - 1)}
          isLastStep={currentStep === steps.length - 1}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
};
