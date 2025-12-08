"use client";

import { ThemeProvider } from "next-themes";
import {
  AnalyticsProvider,
  UmamiAnalyticsProvider,
} from "./AnalyticsProvider/AnalyticsProvider";
import React, { useEffect } from "react";
import { type Language } from "~/i18n/settings";
import { I18NextProvider } from "./I18NextProvider/I18NextProvider";
import { useTranslation } from "react-i18next";

type ProvidersProps = {
  children: React.ReactNode;
  initialLanugage: Language;
};

export function Providers({ children, initialLanugage }: ProvidersProps) {
  return (
    <I18NextProvider initialLanguage={initialLanugage}>
      <DirectionProvider />
      <ThemeProvider attribute="class" forcedTheme="light">
        {children}
      </ThemeProvider>
      <AnalyticsProvider />
      <UmamiAnalyticsProvider />
    </I18NextProvider>
  );
}

// Component to handle RTL/LTR direction changes
function DirectionProvider() {
  const { i18n } = useTranslation();
  
  useEffect(() => {
    // Update direction when language changes
    const isRTL = i18n.language === 'ar';
    const dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
  }, [i18n.language]);
  
  return null;
}
