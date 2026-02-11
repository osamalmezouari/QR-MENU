
const fs = require('fs');
const path = require('path');

const localesDir = 'src/i18n/locales';
const languages = ['ar', 'de', 'el', 'es', 'fr', 'it', 'nl', 'pt']; // Skipping en and pl as they are done

const translations = {
    ar: {
        lastUpdated: "آخر تحديث: 4 فبراير 2026",
        privacy: "سياسة الخصوصية",
        terms: "الشروط والأحكام",
        refund: "سياسة الاسترداد",
        introTitle: "1. مقدمة",
        introContent: "مرحبًا بكم في FeastQR..."
    },
    de: {
        lastUpdated: "Zuletzt aktualisiert: 4. Februar 2026",
        privacy: "Datenschutzerklärung",
        terms: "Allgemeine Geschäftsbedingungen",
        refund: "Rückerstattungsrichtlinie",
        introTitle: "1. Einführung",
        introContent: "Willkommen bei FeastQR..."
    },
    el: {
        lastUpdated: "Τελευταία ενημέρωση: 4 Φεβρουαρίου 2026",
        privacy: "Πολιτική Απορρήτου",
        terms: "Όροι και Προϋποθέσεις",
        refund: "Πολιτική Επιστροφών",
        introTitle: "1. Εισαγωγή",
        introContent: "Καλώς ήρθατε στο FeastQR..."
    },
    es: {
        lastUpdated: "Última actualización: 4 de febrero de 2026",
        privacy: "Política de Privacidad",
        terms: "Términos y Condiciones",
        refund: "Política de Reembolso",
        introTitle: "1. Introducción",
        introContent: "Bienvenido a FeastQR..."
    },
    fr: {
        lastUpdated: "Dernière mise à jour : 4 février 2026",
        privacy: "Politique de Confidentialité",
        terms: "Conditions Générales",
        refund: "Politique de Remboursement",
        introTitle: "1. Introduction",
        introContent: "Bienvenue sur FeastQR..."
    },
    it: {
        lastUpdated: "Ultimo aggiornamento: 4 febbraio 2026",
        privacy: "Informativa sulla Privacy",
        terms: "Termini e Condizioni",
        refund: "Politica di Rimborso",
        introTitle: "1. Introduzione",
        introContent: "Benvenuti su FeastQR..."
    },
    nl: {
        lastUpdated: "Laatst bijgewerkt: 4 februari 2026",
        privacy: "Privacybeleid",
        terms: "Algemene Voorwaarden",
        refund: "Restitutiebeleid",
        introTitle: "1. Inleiding",
        introContent: "Welkom bij FeastQR..."
    },
    pt: {
        lastUpdated: "Última atualização: 4 de fevereiro de 2026",
        privacy: "Política de Privacidade",
        terms: "Termos e Condições",
        refund: "Política de Reembolso",
        introTitle: "1. Introdução",
        introContent: "Bem-vindo ao FeastQR..."
    }
};

languages.forEach(lang => {
    const filePath = path.join(localesDir, lang, 'common.ts');
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');

        // Check if legal already exists
        if (content.includes('legal: {')) {
            console.log(`Skipping ${lang} as it might already have legal section`);
            return;
        }

        const t = translations[lang];
        const legalSection = `
  legal: {
    general: {
      lastUpdated: "${t.lastUpdated}",
      contactPhone: "Contact Phone",
    },
    privacy: {
      title: "${t.privacy}",
      intro: {
        title: "${t.introTitle}",
        content: "${t.introContent}",
      },
    },
    terms: {
      title: "${t.terms}",
    },
    refund: {
      title: "${t.refund}",
    }
  },
};`;

        // Attempt to insert before the last closing brace and export default
        // Pattern:  }, }; export default messages;
        // We look for the last }; before export default

        const regex = /};(\s*export default messages;)/;
        if (regex.test(content)) {
            const newContent = content.replace(regex, `},${legalSection}\n\n$1`);
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`Updated ${lang}`);
        } else {
            console.log(`Could not find insertion point for ${lang}`);
        }
    } else {
        console.log(`File not found: ${filePath}`);
    }
});
