"use client";

import { useTranslation } from "react-i18next";
import { Button } from "~/components/ui/button";
import { MultiCountriesSelect } from "~/components/CountriesSelect/CountriesSelect";
import { api } from "~/trpc/react";
import Select from "react-select";
import { type WizardData } from "../RestaurantWizard";

interface LanguagesStepProps {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
  onNext: () => void;
  onBack: () => void;
  isLastStep: boolean;
  isSubmitting: boolean;
}

export const LanguagesStep = ({ data, updateData, onNext, onBack, isLastStep, isSubmitting }: LanguagesStepProps) => {
  const { t } = useTranslation();
  
  const selectedLanguages = data.languages.selected;
  const defaultLanguage = data.languages.default;

  const handleNext = () => {
      // Auto-set default if missing
      if (!defaultLanguage && selectedLanguages.length > 0) {
          updateData({
              languages: {
                  selected: selectedLanguages,
                  default: selectedLanguages[0] as string
              }
          });
      }
      onNext();
  };

  const { data: allLanguages } = api.languages.getLanguages.useQuery();
  
  const defaultLangOptions = allLanguages
    ?.filter((l: { id: string }) => selectedLanguages.includes(l.id))
    .map((l: { name: string; id: string }) => ({ label: l.name, value: l.id })) || [];

  return (
    <div className="flex flex-col gap-8">
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-medium">{t("wizard.languages.available", "Available Languages")}</h3>
          <p className="text-sm text-muted-foreground">{t("wizard.languages.availableDesc", "Select all languages your menu will be available in.")}</p>
        </div>
        <MultiCountriesSelect
          value={selectedLanguages}
          onChange={(langs) => updateData({
              languages: { ...data.languages, selected: langs }
          })}
          className="w-full"
        />
      </div>

      <div className="space-y-4">
         <div>
          <h3 className="text-lg font-medium">{t("wizard.languages.default", "Default Language")}</h3>
          <p className="text-sm text-muted-foreground">{t("wizard.languages.defaultDesc", "Which language should open by default?")}</p>
        </div>
        <Select
            options={defaultLangOptions}
            value={defaultLangOptions.find(o => o.value === defaultLanguage)}
            onChange={(opt) => updateData({
                languages: { ...data.languages, default: opt?.value || null }
            })}
            placeholder={t("common.select", "Select...")}
            isDisabled={selectedLanguages.length === 0}
            className="w-full"
        />
      </div>

      <div className="flex justify-between pt-6">
        <Button variant="outline" onClick={onBack} disabled={isSubmitting}>
          {t("wizard.back", "Back")}
        </Button>
        <Button onClick={handleNext} disabled={isSubmitting}>
          {isLastStep ? t("wizard.finish", "Finish") : t("wizard.next", "Next Step")}
        </Button>
      </div>
    </div>
  );
};
