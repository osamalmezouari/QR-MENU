"use client";

import i18next from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import resourcesToBackend from "i18next-resources-to-backend";
import { useRef } from "react";
import { initReactI18next, useTranslation } from "react-i18next";
import { z } from "zod";
import { getOptions, type Language } from "~/i18n/settings";
import { zodI18nMap } from "zod-i18n-map";
import zodMessages from "~/i18n/locales/pl/zod";
import zodMessagesEn from "~/i18n/locales/en/zod";
import zodMessagesAr from "~/i18n/locales/ar/zod";
import zodMessagesFr from "~/i18n/locales/fr/zod";
import zodMessagesEs from "~/i18n/locales/es/zod";
import zodMessagesEl from "~/i18n/locales/el/zod";
import zodMessagesNl from "~/i18n/locales/nl/zod";
import zodMessagesDe from "~/i18n/locales/de/zod";
import zodMessagesPt from "~/i18n/locales/pt/zod";
import zodMessagesIt from "~/i18n/locales/it/zod";
import messages from "~/i18n/locales/pl/common";
import messagesEn from "~/i18n/locales/en/common";
import messagesAr from "~/i18n/locales/ar/common";
import messagesFr from "~/i18n/locales/fr/common";
import messagesEs from "~/i18n/locales/es/common";
import messagesEl from "~/i18n/locales/el/common";
import messagesNl from "~/i18n/locales/nl/common";
import messagesDe from "~/i18n/locales/de/common";
import messagesPt from "~/i18n/locales/pt/common";
import messagesIt from "~/i18n/locales/it/common";

export const langaugeCookieExpirationTimeMs = 1000 * 60 * 60 * 24 * 365;

void i18next
  .use(initReactI18next)
  .use(LanguageDetector)
  .use(
    resourcesToBackend(
      (language: string, namespace: string) =>
        import(`../../i18n/locales/${language}/${namespace}.ts`),
    ),
  )
  .init({
    ...getOptions(),
    resources: {
      pl: {
        zod: zodMessages,
        common: messages,
      },
      en: {
        zod: zodMessagesEn,
        common: messagesEn,
      },
      ar: {
        zod: zodMessagesAr,
        common: messagesAr,
      },
      fr: {
        zod: zodMessagesFr,
        common: messagesFr,
      },
      es: {
        zod: zodMessagesEs,
        common: messagesEs,
      },
      el: {
        zod: zodMessagesEl,
        common: messagesEl,
      },
      nl: {
        zod: zodMessagesNl,
        common: messagesNl,
      },
      de: {
        zod: zodMessagesDe,
        common: messagesDe,
      },
      pt: {
        zod: zodMessagesPt,
        common: messagesPt,
      },
      it: {
        zod: zodMessagesIt,
        common: messagesIt,
      },
    },
    lng: undefined,
    detection: {
      order: ["cookie", "querystring", "htmlTag", "navigator"],
      caches: ["cookie"],
      cookieOptions: {
        expires: new Date(Date.now() + langaugeCookieExpirationTimeMs),
      },
    },
  });
z.setErrorMap(zodI18nMap);
export const I18NextProvider = ({
  children,
  initialLanguage,
}: {
  children: React.ReactNode;
  initialLanguage: Language;
}) => {
  const languacheChangedRef = useRef(false);
  const [, i18Next] = useTranslation();

  if (i18Next.language !== initialLanguage && !languacheChangedRef.current) {
    void i18Next.changeLanguage(initialLanguage);
    languacheChangedRef.current = true;
    z.setErrorMap(zodI18nMap);
  }

  return <>{children}</>;
};
