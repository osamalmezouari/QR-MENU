"use client";

import { useTranslation } from "react-i18next";
import { Button } from "~/components/ui/button";
import { DeliveryPriceForm } from "~/pageComponents/RestaurantDashboard/molecules/BusinessHoursForm/DeliveryPriceForm";
import { SocialMediaHandlesForm } from "~/pageComponents/RestaurantDashboard/molecules/SocialMediaHandles/SocialMediaHandles";
import { type WizardData } from "../RestaurantWizard";
import { type SocialMediaFormValues } from "~/pageComponents/RestaurantDashboard/molecules/SocialMediaHandles/SocialMediaHandles.schema";

interface AdditionalInfoStepProps {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
  onNext: () => void;
  onBack: () => void;
  isLastStep: boolean;
  isSubmitting: boolean;
}

export const AdditionalInfoStep = ({ data, updateData, onNext, onBack, isLastStep, isSubmitting }: AdditionalInfoStepProps) => {
  const { t } = useTranslation();
  
  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">{t("deliveryPriceForm.title", "Delivery Price")}</h3>
        </div>
        <DeliveryPriceForm 
            currencySymbol={data.basicInfo.currencySymbol || "$"} 
            value={data.additionalInfo.deliveryPrice}
            onChange={(price) => updateData({
                additionalInfo: { ...data.additionalInfo, deliveryPrice: price }
            })}
            hideSubmit
        /> 
      </div>

      <div className="space-y-4">
        <div>
           <h3 className="text-lg font-medium">{t("socialMediaForm.title", "Social Media")}</h3>
        </div>
        <SocialMediaHandlesForm 
            value={data.additionalInfo.socials}
            onChange={(socials) => updateData({
                additionalInfo: { ...data.additionalInfo, socials }
            })}
            hideSubmit
        />
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onBack} disabled={isSubmitting}>
          {t("wizard.back", "Back")}
        </Button>
        <Button onClick={onNext} disabled={isSubmitting}>
          {isLastStep ? t("wizard.finish", isSubmitting ? "Creating..." : "Finish") : t("wizard.next", "Next Step")}
        </Button>
      </div>
    </div>
  );
};
