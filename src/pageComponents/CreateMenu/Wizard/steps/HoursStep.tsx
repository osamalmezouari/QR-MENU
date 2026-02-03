"use client";

import { useTranslation } from "react-i18next";
import { Button } from "~/components/ui/button";
import { BusinessHoursForm } from "~/pageComponents/RestaurantDashboard/molecules/BusinessHoursForm/BusinessHoursForm";
import { type WizardData } from "../RestaurantWizard";

interface BusinessHoursStepProps {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
  onNext: () => void;
  onBack: () => void;
  isLastStep: boolean;
  isSubmitting: boolean;
}

export const BusinessHoursStep = ({ data, updateData, onNext, onBack, isLastStep, isSubmitting }: BusinessHoursStepProps) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">{t("businessHoursForm.title", "Business Hours")}</h3>
          <p className="text-sm text-muted-foreground">{t("wizard.hoursDesc", "Set your opening and closing times.")}</p>
        </div>
        
        <BusinessHoursForm 
            value={data.hours}
            onChange={(hours) => updateData({ hours })}
            hideSubmit={true}
        />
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
