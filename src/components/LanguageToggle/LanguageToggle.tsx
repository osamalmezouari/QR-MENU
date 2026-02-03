"use client";

import { type Language } from "~/i18n/settings";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/navigation";

type LanguageItem = {
  label: string;
  shortLabel: string;
  icon: string;
};

type LanguageMap = {
  [key in Language]: LanguageItem;
};

const languagesMap: LanguageMap = {
  en: {
    label: "English",
    shortLabel: "EN",
    icon: "https://flagsapi.com/GB/flat/64.png",
  },
  es: {
    label: "Español",
    shortLabel: "ES",
    icon: "https://flagsapi.com/ES/flat/64.png",
  },
  ar: {
    label: "العربية",
    shortLabel: "AR",
    icon: "https://flagsapi.com/SA/flat/64.png",
  },
  pt: {
    label: "Português",
    shortLabel: "PT",
    icon: "https://flagsapi.com/BR/flat/64.png",
  },
  fr: {
    label: "Français",
    shortLabel: "FR",
    icon: "https://flagsapi.com/FR/flat/64.png",
  },
  de: {
    label: "Deutsch",
    shortLabel: "DE",
    icon: "https://flagsapi.com/DE/flat/64.png",
  },
  it: {
    label: "Italiano",
    shortLabel: "IT",
    icon: "https://flagsapi.com/IT/flat/64.png",
  },
  pl: {
    label: "Polski",
    shortLabel: "PL",
    icon: "https://flagsapi.com/PL/flat/64.png",
  },
  nl: {
    label: "Nederlands",
    shortLabel: "NL",
    icon: "https://flagsapi.com/NL/flat/64.png",
  },
  el: {
    label: "Ελληνικά",
    shortLabel: "EL",
    icon: "https://flagsapi.com/GR/flat/64.png",
  },
};

export function LanguageToggle() {
  const [t, i18n] = useTranslation();
  const router = useRouter();
  const currentLang = (i18n.language as Language) || "en";
  const currentLanguage = languagesMap[currentLang] || languagesMap.en;

  const handleChangeLanguage = async (language: Language) => {
    await i18n.changeLanguage(language);
    await i18n.changeLanguage(language);
    router.refresh();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="group flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-[#1C1C1C] shadow-sm transition-all hover:border-[#FF811A]/30 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#FF811A]/20">
          <span className="flex items-center justify-center">
             <img 
               src={currentLanguage.icon} 
               alt={currentLanguage.label} 
               className="h-5 w-5 object-contain"
             />
          </span>
          <span className="hidden sm:inline text-[#696969] group-hover:text-[#1C1C1C]">
            {currentLanguage.shortLabel}
          </span>
          <svg 
            className="h-3.5 w-3.5 text-[#696969] transition-transform group-hover:text-[#FF811A] group-data-[state=open]:rotate-180" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
          <span className="sr-only">{t("languageToggle.toggleLanguage")}</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        align="end" 
        className="min-w-[160px] rounded-xl border border-gray-100 bg-white p-2 shadow-lg"
      >
        {Object.entries(languagesMap).map(([language, { label, icon, shortLabel }]) => (
          <DropdownMenuItem
            key={language}
            onClick={() => void handleChangeLanguage(language as Language)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm cursor-pointer transition-colors ${
              currentLang === language 
                ? "bg-[#FF811A]/10 text-[#FF811A]" 
                : "text-[#1C1C1C] hover:bg-gray-50"
            }`}
          >
            <span className="flex items-center justify-center">
              <img 
                 src={icon} 
                 alt={label} 
               className="h-5 w-5 object-contain"
              />
            </span>
            <span className="flex-1 font-medium">{label}</span>
            {currentLang === language && (
              <svg className="h-4 w-4 text-[#FF811A]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
