import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Anmelden",
    emailLabel: "E-Mail",
    passwordLabel: "Passwort",
    submitButton: "Anmelden",
    forgotPasswordButton: "Passwort vergessen?",
    registerButton: "Registrieren",
  },
  register: {
    title: "Registrieren",
    submitButton: "Registrieren",
    loginButton: "Anmelden",
    checkYourEmailForConfirmation: "Überprüfen Sie Ihre E-Mail zur Bestätigung",
  },
  resetPassword: {
    title: "Passwort zurücksetzen",
    emailLabel: "E-Mail",
    resetButton: "Zurücksetzen",
    checkYourEmailToReset:
      "Überprüfen Sie Ihre E-Mail, um Ihr Passwort zurückzusetzen",
    checkYourEmail: "Überprüfen Sie Ihre E-Mail",
    passwordChangedSuccesfully: "Passwort erfolgreich geändert",
  },
  commonValidation: {
    required: "Dieses Feld ist erforderlich",
    email: "Dieses Feld muss eine gültige E-Mail-Adresse sein",
    passwordConfirm: "Passwörter müssen übereinstimmen",
  },
  common: {
    emailLabel: "E-Mail",
    passwordLabel: "Passwort",
    passwordConfirmLabel: "Passwort bestätigen",
    backButton: "Zurück",
    noTranslation: "Keine Übersetzung",
    passwordSpecialCharacterValidation:
      "Passwort muss ein Sonderzeichen enthalten",
    passwordLengthValidation: "Passwort muss mindestens 8 Zeichen lang sein",
    passwordUppercaseValidation: "Passwort muss einen Großbuchstaben enthalten",
    passwordLowercaseValidation:
      "Passwort muss einen Kleinbuchstaben enthalten",
    passwordConfirmationValidation: "Passwörter müssen übereinstimmen",
    confirmYourEmail: "Bestätigen Sie Ihre E-Mail",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "Restaurants",
    headingText: "Erstellen und verwalten Sie Ihre Restaurants.",
    createMenu: "Restaurant erstellen",
    noMenusCreated: "Keine Restaurants erstellt",
    noMenusCreatedDescription: "Sie haben noch keine Restaurants erstellt",
    restaurantsUsed: "Restaurants",
    upgradePlan: "Plan upgraden",
    subscribeToPlan: "Plan abonnieren",
    limitReached:
      "Sie haben das Restaurant-Limit Ihres Plans erreicht. Upgraden Sie, um mehr zu erstellen.",
    noSubscription:
      "Sie benötigen ein aktives Abonnement, um Restaurants zu erstellen. Bitte abonnieren Sie einen Plan.",
  },
  menuCard: {
    published: "Veröffentlicht",
    notPublished: "Nicht veröffentlicht",
  },
  dashboardSidenav: {
    menus: "Restaurants",
    billing: "Abrechnung",
    transactions: "Transaktionen",
    affiliates: "Partner",
    settings: "Einstellungen",
  },
  settingsPage: {
    headerDescription: "Verwalten Sie Ihre Kontoeinstellungen",
  },
  settings: {
    password: {
      title: "Password",
      description: "Update your account password",
    },
    deleteAccount: {
      title: "Danger Zone",
      description: "Permanently delete your account and all data",
      button: "Delete Account",
      confirmTitle: "Delete Your Account?",
      confirmDescription:
        "This action will schedule your account for deletion in 90 days. After this period, all your data including:",
      dataMenus: "All your restaurant menus",
      dataDishes: "All dishes and categories",
      dataImages: "All uploaded images (from cloud storage)",
      dataSettings: "Account settings and preferences",
      confirmWarning:
        "This action cannot be undone after the 90-day period expires.",
      confirmButton: "Yes, Schedule Deletion",
      scheduledTitle: "Account Deletion Scheduled",
      scheduledDescription:
        "Your account will be deleted on {{date}}. You can cancel this anytime before then.",
      pendingTitle: "Account Deletion Scheduled",
      pendingDescription:
        "Your account is scheduled for deletion on {{date}}. After this date, all your data will be permanently removed.",
      cancelButton: "Cancel Account Deletion",
      cancelConfirmTitle: "Cancel Account Deletion?",
      cancelConfirmDescription:
        "Are you sure you want to cancel the deletion of your account? Your account will remain active and all your data will be preserved.",
      confirmCancelButton: "Yes, Keep My Account",
      cancelledTitle: "Deletion Cancelled",
      cancelledDescription:
        "Your account deletion has been cancelled. Your account is now active.",
    },
  },
  createMenu: {
    header: "Erstellen",
    title: "Erstellen Sie Ihr Restaurant",
  },
  editMenu: {
    header: "Bearbeiten",
    title: "Bearbeiten Sie Ihr Restaurant",
  },
  menuOperations: {
    editMenu: "Menü bearbeiten",
    deleteMenu: "Menü löschen",
    areYouSureYouWantToDeleteThisMenu:
      "Sind Sie sicher, dass Sie dieses Menü löschen möchten?",
    itCannotBeUndone: "Dieser Vorgang kann nicht rückgängig gemacht werden",
    cancel: "Abbrechen",
    delete: "Löschen",
    open: "Öffnen",
    menuDeleted: "Menü gelöscht",
    menuDeletedDescription: "Ihr Menü wurde erfolgreich gelöscht",
  },
  addCategoryButton: {
    addCategory: "Kategorie hinzufügen",
    editCategory: "Kategorie bearbeiten",
    edit: "Bearbeiten",
  },
  addDishButton: {
    addDish: "Gericht hinzufügen",
    editDish: "Gericht bearbeiten",
    edit: "Bearbeiten",
  },
  categoryForm: {
    isVisible: "Sichtbar im Menü",
    save: "Speichern",
  },
  deleteDishButton: {
    delete: "Löschen",
    deleteDish: "Gericht löschen",
    areYouSureYouWantToDeleteThisDish:
      "Sind Sie sicher, dass Sie dieses Gericht löschen möchten",
    cancel: "Abbrechen",
  },
  deleteVariantButton: {
    delete: "Löschen",
    deleteVariant: "Variante löschen",
    areYouSureYouWantToDeleteThisVariant:
      "Sind Sie sicher, dass Sie diese Variante löschen möchten",
    cancel: "Abbrechen",
  },
  dishForm: {
    descriptionPlaceholder: "Pierogi mit gebratenen Zwiebeln und Speck.",
    dishName: "Gerichtname",
    dishDescription: "Gerichtbeschreibung",
    priceInPLN: "Preis",
    dishPhoto: "Gerichtfoto",
    categoryLabel: "Kategorie",
    macronutrientsButton: "Makronährstoffe",
    calories: "Kalorien",
    protein: "Protein (g)",
    carbs: "Kohlenhydrate (g)",
    fat: "Fett (g)",
    weight: "Gewicht (g)",
    macronutrientsDescription:
      "Diese Felder sind optional. Benutzer würden es schätzen!",
    ingredientsLabel: "Zutaten",
    ingredientsPlaceholder: "Tippen Sie, um Zutaten hinzuzufügen...",
    addIngredient: "Hinzufügen",
    isVisible: "Sichtbar im Menü",
  },
  menuForm: {
    save: "Speichern",
    menuLogoImage: "Restaurant-Logo",
    backgroundImage: "Restaurant-Hintergrundbild",
    nameOfRestaurant: "Restaurantname",
    city: "Stadt",
    streetAndNumber: "Straße und Hausnummer",
    phoneNumber: "Telefonnummer",
    currencySymbol: "Währungssymbol",
  },
  userAccountNav: {
    dashboard: "Dashboard",
    settings: "Einstellungen",
    billing: "Abrechnung",
    logout: "Abmelden",
  },
  navbar: {
    login: "Anmelden",
    home: "Startseite",
    dashboard: "Dashboard",
    features: "Funktionen",
    pricing: "Preise",
    faqs: "FAQ",
    contact: "Kontakt",
  },
  menuCreator: {
    changeLanguage: "Sprache ändern",
    noDishes: "Keine Gerichte",
    noDishesDescription:
      "Sie haben noch keine Gerichte für diese Kategorie erstellt.",
    AddDishesToCategory: "Gerichte zur Kategorie hinzufügen",
    noCategory: "Keine Kategorie",
    dishesList: "Gerichtliste",
    categoryNotTranslated: "Kategorie nicht übersetzt",
    dishNotTranslated:
      "Gericht nicht übersetzt. Bitte fügen Sie Übersetzungen für alle Sprachen hinzu, bevor Sie das Menü veröffentlichen.",
    variantsNotTranslated: "Eine der Varianten ist nicht übersetzt",
    variantNotTranslated: "Variante ist nicht übersetzt",
    variants: "Varianten",
  },
  menuPdfGenerator: {
    menu: "MENÜ",
    generatePDFToPrint: "PDF zum Drucken generieren",
  },
  languageSelector: {
    saved: "Gespeichert",
    changesSaved: "Änderungen wurden gespeichert",
    save: "Speichern",
  },
  sidebar: {
    menu: "Menü",
    restaurant: "Restaurant",
    QRMenu: "QR-Menü",
    edit: "Bearbeiten",
    restaurantMenu: "Restaurant-Menü",
    overview: "Übersicht",
    menuEditor: "Menü-Editor",
    settings: "Einstellungen",
    backToDashboard: "Zurück zum Dashboard",
  },
  restaurantDashboard: {
    menuNotFound: "Menü nicht gefunden",
    restaurant: "Restaurant",
    publish: "Veröffentlichen",
    unpublish: "Zurückziehen",
    manageMenu: "Menükarte verwalten",
    settings: "Einstellungen",
    availableLanguages: "Verfügbare Menüsprachen:",
    yourQRCode: "Ihr QR-Code",
    menuPreview: "Menüvorschau",
    menuPublished: "veröffentlicht",
    menuNotPublished: "nicht veröffentlicht",
    defaultLanguage: "Standard-Menüsprache",
    upgradeAccount: "Abonnieren Sie einen Plan, um Ihr Menü zu aktivieren",
    menuUnpublishedNotification: "Menü wurde zurückgezogen",
    menuUnpublishedNotificationDescription:
      "Ihr Menü wurde zurückgezogen. Benutzer können Ihr Menü nicht sehen.",
    menuPublishedNotification: "Menü wurde veröffentlicht",
    menuPublishedNotificationDescription:
      "Ihr Menü wurde veröffentlicht. Benutzer können Ihr Menü sehen.",
    viewQRCode: "QR-Code anzeigen",
    scanQRCode: "Scannen Sie diesen QR-Code, um Ihr Menü anzuzeigen",
    linkCopied: "Link kopiert!",
    linkCopiedDesc: "Menü-URL in die Zwischenablage kopiert",
    copyLink: "Link kopieren",
    qrDownloaded: "QR heruntergeladen!",
    qrDownloadedDesc: "QR-Code als PNG gespeichert",
    downloadQR: "QR-Code herunterladen",
    viewLiveMenu: "Ihr Live-Menü anzeigen",
    editDishes: "Gerichte und Kategorien bearbeiten",
  },
  languageToggle: {
    toggleLanguage: "Sprache umschalten",
  },
  imageUploadInput: {
    restore: "Wiederherstellen",
  },
  cropImageModal: {
    adjustImage: "Bild anpassen",
    close: "Schließen",
  },
  colorModeToggle: {
    toggleTheme: "Design umschalten",
    light: "Hell",
    dark: "Dunkel",
    system: "System",
  },
  landingPage: {
    backgroundAlt: "Landingpage-Hintergrundbild",
    section1: {
      header: "Innovatives Online",
      headerHighlight: "Menü",
      headerSuffix: "für Ihr Restaurant",
      description:
        "Erstellen und passen Sie Online-Menüs an und erhalten Sie Ihre eigenen QR-Codes, um Kunden Komfort und schnelle Bestellung zu bieten",
      getStarted: "Jetzt starten",
      learnMore: "Mehr erfahren",
      featuredOn: "Vorgestellt auf",
      productHunt: "Product Hunt",
      heroImageAlt: "Hero-Bild",
      credit: "Erstellt von",
    },
    section2: {
      showcaseAlt: "Showcase-Bild",
      featuresTitle: "Unsere leistungsstarken Funktionen...",
      restaurantSuccess: "Ihr Restauranterfolg!",
      discoverWhy:
        "Entdecken Sie, warum unser Projekt die perfekte Lösung für Ihr Restaurant ist",
      createCustomize: "Erstellen und anpassen",
      onlineMenus: "Online-Menüs",
      onlineMenusDescription:
        "Erstellen Sie attraktive Online-Menüs in wenigen einfachen Schritten. Passen Sie sie an Ihren Stil und saisonale Menüänderungen an, ohne technische Kenntnisse.",
      generateQR: "Generieren",
      qrCodes: "QR-Codes",
      streamlinedOrders: "für optimierte Bestellungen",
      qrCodesDescription:
        "Generieren Sie einzigartige QR-Codes, mit denen Ihre Kunden das Menü scannen und kontaktlose Bestellungen aufgeben können. Dies beschleunigt den Service und erhöht die Sicherheit.",
      easyMenu: "Einfaches Menü",
      priceManagement: "und Preismanagement",
      menuPriceManagementDescription:
        "Kontrollieren Sie Ihr Menü und Ihre Preise von überall. Aktualisieren Sie sie in Echtzeit und reagieren Sie auf Markt- und saisonale Änderungen.",
      manageOnlineOrders: "Online-Bestellungen verwalten",
      manageOnlineOrdersDescription:
        "Durch das Sammeln von Daten über Bestellungen und Kundenpräferenzen können Sie Menüs, Werbeangebote und Services an deren Bedürfnisse anpassen, was zu Loyalität und Gewinnen führt.",
      enhanceCustomerService: "Kundenservice verbessern",
      enhanceCustomerServiceDescription:
        "Verbessern Sie die Servicequalität mit einem einfacheren und intuitiveren Online-Menü. Ihre Kunden erhalten schnelleren und personalisierten Zugang zu Gerichten.",
      showcaseMobileAlt: "Showcase-Mobilbild",
    },
    section3: {
      pricingTitle: "Preispläne",
      planPro: "Plan Pro",
      oneMonthFree: "(1 Monat kostenlos testen)",
      enterprise: "Enterprise",
      contactUs: "(Kontaktieren Sie uns)",
    },
    pricing: {
      toggle: {
        monthly: "Monatlich",
        annually: "Jährlich",
      },
      standard: {
        name: "Standard",
        description: "Innovieren Sie Ihr Esserlebnis mit Online-Menüs.",
        feature1: "Erstellen Sie ein Menü für Ihr Restaurant",
        feature2: "Zeigen Sie Makronährstoffe, Allergene und mehr an",
        feature3: "Menüübersetzungen",
      },
      enterprise: {
        name: "Enterprise",
        price: "Kontaktieren Sie uns",
        yearlyPrice: "Kontaktieren Sie uns",
        description:
          "Verwalten Sie alle Restaurants mit unseren leistungsstarken Funktionen und Integrationen.",
        feature1: "Eigene Domain",
        feature2: "Personalisiertes Branding",
        feature3: "24/7 Support",
        extraBenefits: "Alles im kostenlosen Plan, plus",
      },
    },
    hero: {
      title: "Moderne Restaurant",
      titleHighlight: "QR-Menüs",
      subtitle:
        "Mehrsprachige Unterstützung. Keine Druckkosten. Sofortige Aktualisierungen. Erstellen Sie ein Menü, das Ihre Kunden scannen, in ihrer Sprache lesen und lieben.",
      saveMoney: "Geld sparen",
      noPrintingCosts: "Keine Druckkosten mehr",
      updateInstantly: "Sofort aktualisieren",
      changePricesSeconds: "Preise und Artikel in Sekunden ändern",
      excellentOn: "Ausgezeichnet auf",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Starten Sie in 4 einfachen Schritten",
      step1: "Fügen Sie Ihr Restaurant hinzu",
      step2: "Erstellen Sie Ihr Menü",
      step3: "Drucken Sie Ihren QR-Code",
      step4: "Kunden scannen & bestellen",
    },
    features: {
      tagline: "Warum Restoria QR",
      title: "Zeit sparen, Geld sparen,",
      titleHighlight: "Alle erreichen",
      subtitle:
        "Drei leistungsstarke Funktionen, die Restaurants intelligenter wachsen lassen.",
      multiLanguage: {
        title: "Mehrsprachige",
        titleSuffix: "Menüs",
        description:
          "Bieten Sie Ihr Menü in 10 Sprachen an: Arabisch, Englisch, Französisch, Spanisch, Deutsch, Italienisch, Portugiesisch, Polnisch, Niederländisch und Griechisch. Touristen und Einheimische können Ihr Menü in ihrer eigenen Sprache lesen.",
      },
      zeroPrinting: {
        title: "Keine",
        titleSuffix: "Druckkosten",
        description:
          "Hören Sie auf, Menüs jedes Mal neu zu drucken, wenn sich Preise ändern. Aktualisieren Sie Ihr digitales Menü einmal, und jeder Kunde sieht sofort die neueste Version.",
      },
      instantUpdates: {
        title: "Sofortige",
        titleSuffix: "Menü-Aktualisierungen",
        description:
          "Ändern Sie ein Gericht, aktualisieren Sie einen Preis oder fügen Sie ein Foto hinzu — es dauert Sekunden. Kunden, die Ihren QR-Code scannen, sehen immer das aktuellste Menü.",
      },
    },
    showcase: {
      tagline: "Für Restaurantbesitzer",
      title: "Führen Sie Ihr Restaurant intelligenter",
      description:
        "Hören Sie auf, Geld für gedruckte Menüs zu verschwenden, die veralten. Mit Restoria QR aktualisieren Sie Ihr Menü einmal und jeder Kunde sieht die neueste Version — kein Nachdruck erforderlich.",
      feature1: "Preise und Artikel sofort aktualisieren",
      feature2: "Druckkosten für immer eliminieren",
      feature3: "10 Sprachen",
      feature4: "Keine App - Funktioniert auf jedem Telefon",
    },
    newPricing: {
      tagline: "Preispläne",
      title: "Einfache, transparente",
      titleHighlight: "Preise",
      subtitle:
        "Wählen Sie den Plan, der zu Ihrem Restaurant passt. Alle Pläne beinhalten jährliche Abrechnung ohne versteckte Gebühren.",
      discount: "-30%",
      mostPopular: "Beliebteste",
      paymentNote:
        "Zahlung per Banküberweisung. Erhalten Sie sofortigen Zugang zu Ihrem Konto mit flexiblen 24-Stunden-Zahlungsbedingungen.",
      monthly: "Monatlich",
      yearly: "Jährlich",
      perMonth: "/Monat",
      savePercent: "Sparen Sie 29%",
      tax: "Nettopreis",
      starter: {
        name: "Starter",
        subtitle: "1 Restaurant",
        originalPrice: "99€",
        price: "69€",
        monthlyPrice: "8€",
        period: "/Jahr",
        description: "Perfekt für Einzelstandort-Restaurants",
        feature1: "1 Restaurant verwalten",
        feature2: "Digitales QR-Menü mit sofortigen Updates",
        feature3: "Mehrsprachige Unterstützung (10 Sprachen)",
        feature4: "Menükategorien & Gerichtvarianten",
        feature5: "Nährwertinformationen & Diät-Tags",
        feature6: "QR-Codes & einzigartige Menü-URL generieren",
        feature7: "Menüs jederzeit veröffentlichen/zurückziehen",
        buttonText: "7 Tage Gratis Testen",
        buttonTextMonthly: "7 Tage Gratis Testen",
      },
      pro: {
        name: "Pro",
        subtitle: "Bis zu 3 Restaurants",
        originalPrice: "271€",
        price: "190€",
        monthlyPrice: "22€",
        period: "/Jahr",
        description: "Ideal für wachsende Restaurantgruppen",
        feature1: "Bis zu 3 Restaurants verwalten",
        feature2: "Alle Starter-Funktionen pro Restaurant",
        feature3: "Multi-Restaurant-Dashboard",
        feature4: "Personalisierte Onboarding-Unterstützung",
        feature5: "Mehrsprachige Menüs pro Restaurant",
        feature6: "QR-Code-Generierung pro Standort",
        feature7: "Prioritäts-Kundensupport",
        buttonText: "Pro wählen",
      },
      business: {
        name: "Business",
        subtitle: "Mehr als 3 Restaurants",
        price: "Individuell",
        period: "/Jahr",
        description: "Ideal für Franchises & große Gruppen",
        feature1: "3+ Restaurants verwalten",
        feature2: "Alle Pro-Funktionen",
        feature3: "Flexible Preise pro Restaurant",
        feature4: "Individuelles Onboarding & Prioritäts-Support",
        feature5: "Mehrsprachige Menüs für alle Standorte",
        feature6: "Dediziertes Account-Management",
        feature7: "Perfekt für Franchises",
        buttonText: "Vertrieb kontaktieren",
      },
    },
    faqs: {
      tagline: "Fragen?",
      title: "Häufig gestellte",
      titleHighlight: "Fragen",
      subtitle:
        "Alles, was Sie über Restoria QR und digitale Menüs wissen müssen",
      q1: {
        question: "Wie spart mir Restoria QR Geld?",
        answer:
          "Mit Restoria QR müssen Sie nie wieder Menüs nachdrucken. Jedes Mal, wenn Sie einen Preis ändern, ein Gericht hinzufügen oder Ihr Angebot aktualisieren, wird Ihr digitales Menü sofort aktualisiert — ohne zusätzliche Kosten. Drucken Sie einmal (nur Ihren QR-Code) und Sie sind für immer fertig.",
      },
      q2: {
        question: "Welche Sprachen unterstützt Restoria QR?",
        answer:
          "Restoria QR unterstützt 10 Sprachen: Arabisch, Englisch, Französisch, Spanisch, Deutsch, Italienisch, Portugiesisch, Polnisch, Niederländisch und Griechisch. Ihre Kunden tippen einfach, um die Sprache zu wechseln — perfekt für Touristengebiete und internationale Gäste.",
      },
      q3: {
        question: "Wie schnell kann ich mein Menü aktualisieren?",
        answer:
          "Sofort. Ändern Sie einen Preis, markieren Sie einen Artikel als ausverkauft oder fügen Sie ein neues Gericht hinzu — es dauert nur Sekunden. Sobald Sie speichern, sieht jeder Kunde, der Ihren QR-Code scannt, sofort das aktualisierte Menü.",
      },
      q4: {
        question: "Müssen meine Kunden eine App herunterladen?",
        answer:
          "Nein. Kunden scannen einfach Ihren QR-Code mit der Kamera ihres Telefons, und Ihr Menü öffnet sich direkt in ihrem Browser. Keine Downloads, keine Anmeldungen — einfach ein sofortiges, reibungsloses Erlebnis.",
      },
      q5: {
        question: "Gibt es einen kostenlosen Plan, mit dem ich starten kann?",
        answer:
          "Ja! Unser kostenloser Starter-Plan ermöglicht es Ihnen, ein einfaches Menü mit bis zu 10 Artikeln und einem QR-Code zu erstellen. Es ist der perfekte Weg, Restoria QR auszuprobieren, bevor Sie upgraden, um mehr Funktionen freizuschalten.",
      },
      q6: {
        question: "Kann ich Fotos zu meinen Menüartikeln hinzufügen?",
        answer:
          "Absolut. Laden Sie Fotos für jeden Menüartikel hoch, um Ihre Gerichte unwiderstehlich aussehen zu lassen. Hochwertige Bilder helfen Kunden, schneller zu entscheiden und können Bestellungen erhöhen.",
      },
    },
    cta: {
      title: "Wir Digitalisieren Ihr Menü Für Sie",
      subtitle:
        "Haben Sie ein Papiermenü oder ein Menübuch? Senden Sie es uns per E-Mail und unser Team verwandelt es in ein schönes digitales Menü — bereit für QR-Codes und sofortige Aktualisierungen.",
      contactUs: "Kontaktieren Sie uns",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Gespeichert",
    changeSavedDescription: "Änderungen wurden gespeichert",
    save: "Speichern",
  },
  notFound: {
    title: "Seite nicht gefunden",
    goBack: "Zurück zur Hauptseite",
  },
  errorPage: {
    title: "Ein Fehler ist aufgetreten",
    description:
      "Wir entschuldigen uns! Wenn das Problem weiterhin besteht, kontaktieren Sie uns unter",
    tryAgain: "Erneut versuchen",
    goBack: "Zurück zur Hauptseite",
  },
  tags: {
    keto: "Keto",
    vegan: "Vegan",
    vegetarian: "Vegetarisch",
    glutenFree: "Glutenfrei",
    lactoseFree: "Laktosefrei",
    lowCarb: "Low Carb",
    highProtein: "Hoher Proteingehalt",
    lowFat: "Fettarm",
    highFiber: "Ballaststoffreich",
    sugarFree: "Zuckerfrei",
    organic: "Bio",
  },
  dishVariantForm: {
    variantName: "Variantenname",
    variantDescription: "Variantenbeschreibung",
    priceInPLN: "Preis",
    variantNamePlaceholder: "Combo-Box",
    variantDescriptionPlaceholder: "Combo-Box enthält Pommes und ein Getränk.",
  },
  addDishVariantButton: {
    edit: "Bearbeiten",
    addVariant: "Variante hinzufügen",
    editVariant: "Variante bearbeiten",
  },
  globalMetadata: {
    title: "Online-Menü für Ihr Restaurant",
    description:
      "Erstellen und passen Sie Online-Menüs an und generieren Sie Ihre eigenen QR-Codes, um Kunden Komfort und schnelle Bestellung zu bieten.",
    keywords:
      "Menü, Restaurant, Online, QR, Bestellungen, Gastronomie, Restaurants, Essen, Restaurant, Speisen",
    category: "Restaurant",
    openGraph: {
      title: "Online-Menü für Ihr Restaurant",
      description:
        "Erstellen und passen Sie Online-Menüs an und generieren Sie Ihre eigenen QR-Codes, um Kunden Komfort und schnelle Bestellung zu bieten.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - erstellen Sie Ihr Online-Menü",
      locale: "de_DE",
    },
    twitter: {
      title: "Online-Menü für Ihr Restaurant",
      description:
        "Erstellen und passen Sie Online-Menüs an und generieren Sie Ihre eigenen QR-Codes, um Kunden Komfort und schnelle Bestellung zu bieten.",
    },
  },
  googleReviewGuideModal: {
    title: "Wie füge ich einen Google-Bewertungslink zu meinem Menü hinzu?",
    step: "Schritt {step}",
    description:
      "Erstellen Sie einen Google-Bewertungslink für Ihr Restaurant und fügen Sie ihn zu Ihrem Menü hinzu. So können Ihre Kunden eine Bewertung für Ihr Restaurant bei Google hinterlassen.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Finden Sie Ihr Restaurant auf Google Maps",
      step2: "2. Klicken Sie auf 'Bewertung schreiben'",
      step3:
        "3. Kopieren Sie den Link aus der Adressleiste und fügen Sie ihn in das Feld 'Google-Bewertungslink' im Tab 'Restaurant' des Menü-Editors ein",
    },
    googleDashboard: {
      name: "Google My Business Dashboard",
      step1: "Gehen Sie zum Google My Business Dashboard",
      step2:
        "Wenn Sie mehrere Standorte haben, wählen Sie den Standort aus, dem Sie einen Bewertungslink hinzufügen möchten.",
      step3: "Klicken Sie im linken Menü auf 'Startseite'",
      step4: "Klicken Sie auf 'Mehr Bewertungen erhalten'",
      step5: "Kopieren Sie den Link aus der Adressleiste.",
      step6:
        "Fügen Sie den Link in das Feld 'Google-Bewertungslink' im Tab 'Restaurant' des Menü-Editors ein",
    },
    ready: "Fertig!",
  },
  socialMediaForm: {
    title: "Soziale Medien",
    facebookPlaceholder: "Facebook-Link",
    instagramPlaceholder: "Instagram-Link",
    googlePlaceholder: "Google-Bewertungslink",
    save: "Speichern",
    description:
      "Fügen Sie Links zu Ihren sozialen Medien hinzu, um die Reichweite Ihres Restaurants zu erhöhen.",
    updatedToastTitle: "Social-Media-Links aktualisiert",
    updatedToastDescription:
      "Ihre Social-Media-Links wurden erfolgreich aktualisiert",
  },
  toastCommon: {
    errorTitle: "Fehler",
    errorDescription: "Etwas ist schief gelaufen",
  },
  menuPrintCreator: {
    title: "QR-Code-Karten-Ersteller",
    socialMediaLabel: "Soziale Medien",
    socialMediaDescription:
      "Fügen Sie Ihre Social-Media-Handles zu Ihrem Menü hinzu, um Ihre Follower zu erhöhen.",
    instagramHandlePlaceholder: "Instagram-Handle",
    facebookHandlePlaceholder: "Facebook-Handle",
    wifiPasswordLabel: "WLAN-Passwort",
    wifiPasswordDescription:
      "Wenn Sie ein WLAN-Passwort haben, fügen Sie es zu Ihrem Menü hinzu, um Ihren Kunden die Verbindung zu erleichtern.",
    wifiPasswordPlaceholder: "Ihr WLAN-Passwort",
    restaurantNameLabel: "Restaurantname hinzufügen",
    qrCodeEnabledLabel: "Logo im QR-Code einschließen",
  },
  billing: {
    heading: "Abrechnung",
    description:
      "Verwalten Sie Ihre Abrechnungsinformationen und Ihren Abonnementplan.",
    cancel: "Abbrechen",
    areYouSureYouWantToCancelSubscription:
      "Sind Sie sicher, dass Sie Ihr Abonnement kündigen möchten?",
    sadToSeeYouGo:
      "Es ist schade, Sie gehen zu sehen :(, wenn Sie Feedback haben, das uns helfen kann uns zu verbessern, schreiben Sie uns bitte an: support@restoriaqr.com",
    continue: "Fortfahren",
    plan: "Plan",
    trialDaysRemaining: "{{days}}-Tage-Testversion",
    currentPeriod: "Aktueller Zeitraum",
    nextBillingDate: "Nächstes Abrechnungsdatum",
    startedAt: "Mitglied seit",
    viewPlans: "Pläne anzeigen",
    scheduleCancellation: "Kündigung planen",
    confirmCancellation: "Kündigung bestätigen",
    scheduling: "Planen...",
    cancellationNote:
      "Ihr Abonnement bleibt bis zum Ende des aktuellen Abrechnungszeitraums aktiv.",
    cancellationScheduled: "Kündigung geplant",
    cancellationScheduledTitle: "Kündigung geplant",
    cancellationScheduledMessage: "Ihr Abonnement wird am {{date}} gekündigt",
    subscriptionPlan: "Abonnementplan",
    subscriptionDescription:
      "Online-Menü und QR-Code für Ihre Kunden zum Scannen.",
    youAreCurrentlyOn: {
      firstPart: "Ihr Plan: ",
      premium: "Premium",
      free: "Kostenlos",
    },
    customerPortal: {
      goTo: "Gehen Sie zu Ihrem Kundenportal, um Ihr Abonnement zu verwalten.",
      description:
        "Zahlungsverlauf anzeigen, Rechnungen herunterladen und Abonnements und Zahlungsmethoden verwalten.",
      title: "Kundenportal",
    },
  },
  contactUsCard: {
    title:
      "Stellen Sie uns Ihr aktuelles Menü zur Verfügung, und wir kümmern uns um alles — von Design und Integration bis zur Einrichtung.",
    subtitle:
      "Unser Team steht bereit, Ihnen zu helfen. Vertrauen Sie auf unseren Menu QR Creator-Service; wir erledigen alles für Sie und schaffen das ultimative Menüerlebnis mit nahtloser QR-Integration und Echtzeit-Updates.",
    contactUs: "Kontaktieren Sie uns:",
  },
  affiliates: {
    title: "Partner",
    description: "Verwalten Sie Ihr Partnersystem",
    comingSoon: "Demnächst verfügbar!",
  },
  transactions: {
    heading: "Transaktionen",
    description: "Zeigen Sie Ihre Zahlungshistorie und Rechnungen an.",
    paymentHistory: "Zahlungshistorie",
    historyDescription: "Alle Ihre Zahlungen und Rechnungen von Paddle.",
    date: "Datum",
    invoice: "Rechnung",
    product: "Produkt",
    status: "Status",
    amount: "Betrag",
    noTransactions: "Noch keine Transaktionen",
    noTransactionsDescription:
      "Ihre Zahlungshistorie wird hier angezeigt, sobald Sie einen Kauf tätigen.",
  },
  notifications: {
    menuNotFound: "Menü nicht gefunden",
    subscriptionCancelled: "Abonnement gekündigt",
    subscriptionCancelledDescription:
      "Geben Sie uns gerne Feedback, wie wir uns verbessern können! support@restoriaqr.com",
    somethingWentWrong: "Etwas ist schief gelaufen.",
    tryAgainLater: "Versuchen Sie es später erneut.",
    dishSaved: "Gericht erfolgreich gespeichert",
    dishSavedDescription: "Ihr Gericht wurde aktualisiert",
  },
  footer: {
    description:
      "Erstellen Sie schöne digitale Menüs und QR-Codes für Ihr Restaurant. Der moderne Weg, Ihr Angebot zu präsentieren.",
    product: "Produkt",
    aboutUs: "Über uns",
    whatWeDo: "Was wir tun",
    contactUs: "Kontaktieren Sie uns",
    followUs: "Folgen Sie uns",
    legal: "Rechtliches",
    privacyPolicy: "Datenschutzrichtlinie",
    termsAndConditions: "Allgemeine Geschäftsbedingungen",
    refundPolicy: "Rückerstattungsrichtlinie",
    discordCommunity: "Discord-Community",
    twitterPage: "Twitter-Seite",
    ventures: "Miłosz Jankiewicz Ventures.",
    allRightsReserved: "© {{year}} Restoria QR. Alle Rechte vorbehalten.",
  },
  paymentSuccess: {
    title: "Zahlung erfolgreich",
    message: "Erfolg! Ihre Zahlung ist abgeschlossen und alles ist bereit.",
    goToDashboard: "Zum Dashboard",
    poweredBy: "Unterstützt von",
  },
  restaurantProfile: {
    allCategories: "Alle Kategorien",
    noDishes: "Keine Gerichte in dieser Kategorie verfügbar.",
    welcomeMessage:
      "Willkommen in unserem Restaurant! Entdecken Sie unser köstliches Menü.",
  },
  dishDetails: {
    close: "Schließen",
    nutritionalInfo: "Nährwertangaben",
    calories: "Kalorien",
    protein: "Protein",
    carbs: "Kohlenhydrate",
    fat: "Fett",
    weight: "Gewicht",
    ingredients: "Zutaten",
    noAdditionalInfo: "Keine zusätzlichen Informationen verfügbar",
  },
  legal: {
    general: {
      lastUpdated: "Zuletzt aktualisiert: 4. Februar 2026",
      contactPhone: "Kontakttelefon",
    },
    privacy: {
      title: "Datenschutzerklärung",
      intro: {
        title: "1. Einführung",
        content:
          "Willkommen bei Restoria QR. Wir sind dem Schutz Ihrer persönlichen Daten und Ihres Rechts auf Privatsphäre verpflichtet.",
      },
      sections: {
        infoCollect: {
          title: "2. Erhobene Informationen",
          content:
            "Wir erfassen Informationen, die Sie uns direkt zur Verfügung stellen...",
        },
        howUse: {
          title: "3. Verwendung Ihrer Daten",
          content:
            "Wir verwenden Ihre Informationen, um unsere Dienste bereitzustellen und zu verbessern...",
        },
        payment: {
          title: "4. Zahlungsabwicklung",
          content:
            "Alle Zahlungstransaktionen werden von Paddle.com Market Limited verarbeitet...",
        },
        dataSharing: {
          title: "5. Weitergabe von Daten",
          content:
            "Wir können Ihre Informationen mit Dienstleistern teilen und für rechtliche Anforderungen.",
        },
        retention: {
          title: "6. Datenspeicherung",
          content:
            "Wir speichern Ihre personenbezogenen Daten so lange wie nötig...",
        },
        rights: {
          title: "7. Ihre Rechte (DSGVO)",
          content:
            "Als Einwohner des Europäischen Wirtschaftsraums (EWR) haben Sie bestimmte Rechte...",
        },
        contact: {
          title: "13. Kontakt",
          content:
            "Bei Fragen zu dieser Datenschutzerklärung kontaktieren Sie uns bitte.",
        },
      },
    },
    terms: {
      title: "Allgemeine Geschäftsbedingungen",
      intro: {
        title: "1. Zustimmung zu den Bedingungen",
        content:
          "Durch den Zugriff auf Restoria QR stimmen Sie diesen Bedingungen zu...",
      },
      sections: {
        desc: {
          title: "2. Beschreibung des Dienstes",
          content:
            "Restoria QR bietet ein cloudbasiertes digitales Menüverwaltungssystem...",
        },
        account: {
          title: "3. Kontoregistrierung",
          content:
            "Um den Dienst zu nutzen, müssen Sie genaue Informationen angeben.",
        },
        payment: {
          title: "4. Abonnement und Zahlungen",
          content:
            "Alle Zahlungen werden von Paddle.com Market Limited verarbeitet.",
        },
        cancel: {
          title: "5. Kündigung und Rückerstattungen",
          content: "Sie können Ihr Abonnement jederzeit kündigen.",
        },
        content: {
          title: "6. Benutzerinhalte und Daten",
          content:
            "Sie behalten alle Rechte an den von Ihnen hochgeladenen Inhalten.",
        },
        termination: {
          title: "10. Beendigung",
          content:
            "Wir können Ihr Konto sofort sperren, wenn Sie gegen diese Bedingungen verstoßen.",
        },
      },
    },
    refund: {
      title: "Rückerstattungsrichtlinie",
      intro: {
        title: "1. Übersicht",
        content:
          "Bei Restoria QR möchten wir, dass Sie vollkommen zufrieden sind. Alle Zahlungen werden von Paddle verarbeitet.",
      },
      sections: {
        trial: {
          title: "2. Kostenloser Testzeitraum",
          content:
            "Wir bieten eine 7-tägige kostenlose Testversion für den Starter-Plan an.",
        },
        eligibility: {
          title: "3. Rückerstattungsberechtigung",
          content:
            "Wir bieten eine 14-tägige Geld-zurück-Garantie für Erstabonnenten.",
        },
        request: {
          title: "4. Rückerstattung beantragen",
          content:
            "Kontaktieren Sie unser Support-Team unter support@restoriaqr.com.",
        },
        processing: {
          title: "5. Rückerstattungsbearbeitung",
          content:
            "Rückerstattungen werden über Paddle innerhalb von 5-10 Werktagen bearbeitet.",
        },
      },
    },
  },
};

export default messages;
