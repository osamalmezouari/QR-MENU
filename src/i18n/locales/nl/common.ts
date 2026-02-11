import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Inloggen",
    emailLabel: "E-mail",
    passwordLabel: "Wachtwoord",
    submitButton: "Inloggen",
    forgotPasswordButton: "Wachtwoord vergeten?",
    registerButton: "Registreren",
  },
  register: {
    title: "Registreren",
    submitButton: "Registreren",
    loginButton: "Inloggen",
    checkYourEmailForConfirmation: "Controleer uw e-mail voor bevestiging",
  },
  resetPassword: {
    title: "Wachtwoord Resetten",
    emailLabel: "E-mail",
    resetButton: "Resetten",
    checkYourEmailToReset: "Controleer uw e-mail om uw wachtwoord te resetten",
    checkYourEmail: "Controleer uw e-mail",
    passwordChangedSuccesfully: "Wachtwoord succesvol gewijzigd",
  },
  commonValidation: {
    required: "Dit veld is verplicht",
    email: "Dit veld moet een geldig e-mailadres zijn",
    passwordConfirm: "Wachtwoorden moeten overeenkomen",
  },
  common: {
    emailLabel: "E-mail",
    passwordLabel: "Wachtwoord",
    passwordConfirmLabel: "Wachtwoord bevestigen",
    backButton: "Terug",
    noTranslation: "Geen vertaling",
    passwordSpecialCharacterValidation:
      "Wachtwoord moet een speciaal teken bevatten",
    passwordLengthValidation: "Wachtwoord moet minimaal 8 tekens lang zijn",
    passwordUppercaseValidation: "Wachtwoord moet een hoofdletter bevatten",
    passwordLowercaseValidation: "Wachtwoord moet een kleine letter bevatten",
    passwordConfirmationValidation: "Wachtwoorden moeten overeenkomen",
    confirmYourEmail: "Bevestig uw e-mail",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "Restaurants",
    headingText: "Maak en beheer uw restaurants.",
    createMenu: "Restaurant Maken",
    noMenusCreated: "Geen Restaurants Gemaakt",
    noMenusCreatedDescription: "U heeft nog geen restaurants gemaakt",
    restaurantsUsed: "restaurants",
    upgradePlan: "Plan Upgraden",
    subscribeToPlan: "Abonneer op een Plan",
    limitReached:
      "U heeft de restaurantlimiet van uw plan bereikt. Upgrade om meer te maken.",
    noSubscription:
      "U heeft een actief abonnement nodig om restaurants te maken. Abonneer u op een plan.",
  },
  menuCard: {
    published: "Gepubliceerd",
    notPublished: "Niet Gepubliceerd",
  },
  dashboardSidenav: {
    menus: "Restaurants",
    billing: "Facturering",
    transactions: "Transacties",
    affiliates: "Partners",
    settings: "Instellingen",
  },
  settingsPage: {
    headerDescription: "Beheer uw accountinstellingen",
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
    header: "Maken",
    title: "Maak uw Restaurant",
  },
  editMenu: {
    header: "Bewerken",
    title: "Bewerk uw Restaurant",
  },
  menuOperations: {
    editMenu: "Menu Bewerken",
    deleteMenu: "Menu Verwijderen",
    areYouSureYouWantToDeleteThisMenu:
      "Weet u zeker dat u dit menu wilt verwijderen?",
    itCannotBeUndone: "Deze actie kan niet ongedaan worden gemaakt",
    cancel: "Annuleren",
    delete: "Verwijderen",
    open: "Openen",
    menuDeleted: "Menu Verwijderd",
    menuDeletedDescription: "Uw menu is succesvol verwijderd",
  },
  addCategoryButton: {
    addCategory: "Categorie Toevoegen",
    editCategory: "Categorie Bewerken",
    edit: "Bewerken",
  },
  addDishButton: {
    addDish: "Gerecht Toevoegen",
    editDish: "Gerecht Bewerken",
    edit: "Bewerken",
  },
  categoryForm: {
    isVisible: "Zichtbaar op menu",
    save: "Opslaan",
  },
  deleteDishButton: {
    delete: "Verwijderen",
    deleteDish: "Gerecht Verwijderen",
    areYouSureYouWantToDeleteThisDish:
      "Weet u zeker dat u dit gerecht wilt verwijderen?",
    cancel: "Annuleren",
  },
  deleteVariantButton: {
    delete: "Verwijderen",
    deleteVariant: "Variant Verwijderen",
    areYouSureYouWantToDeleteThisVariant:
      "Weet u zeker dat u deze variant wilt verwijderen?",
    cancel: "Annuleren",
  },
  dishForm: {
    descriptionPlaceholder: "Pasta met tomatensaus en mozzarella.",
    dishName: "Gerechtnaam",
    dishDescription: "Gerechtbeschrijving",
    priceInPLN: "Prijs",
    dishPhoto: "Gerechtfoto",
    categoryLabel: "Categorie",
    macronutrientsButton: "Macronutriënten",
    calories: "Calorieën",
    protein: "Eiwit (g)",
    carbs: "Koolhydraten (g)",
    fat: "Vet (g)",
    weight: "Gewicht (g)",
    macronutrientsDescription:
      "Deze velden zijn optioneel. Uw klanten zullen het waarderen!",
    ingredientsLabel: "Ingrediënten",
    ingredientsPlaceholder: "Typ om ingrediënten toe te voegen...",
    addIngredient: "Toevoegen",
    isVisible: "Zichtbaar op menu",
  },
  menuForm: {
    save: "Opslaan",
    menuLogoImage: "Restaurant Logo",
    backgroundImage: "Restaurant Achtergrondafbeelding",
    nameOfRestaurant: "Restaurantnaam",
    city: "Stad",
    streetAndNumber: "Straat en Nummer",
    phoneNumber: "Telefoonnummer",
    currencySymbol: "Valutasymbool",
  },
  userAccountNav: {
    dashboard: "Dashboard",
    settings: "Instellingen",
    billing: "Facturering",
    logout: "Uitloggen",
  },
  navbar: {
    login: "Inloggen",
    home: "Home",
    dashboard: "Dashboard",
    features: "Functies",
    pricing: "Prijzen",
    faqs: "Veelgestelde vragen",
    contact: "Contact",
  },
  menuCreator: {
    changeLanguage: "Taal Wijzigen",
    noDishes: "Geen Gerechten",
    noDishesDescription:
      "U heeft nog geen gerechten gemaakt voor deze categorie.",
    AddDishesToCategory: "Gerechten Toevoegen aan Categorie",
    noCategory: "Geen Categorie",
    dishesList: "Gerechtenlijst",
    categoryNotTranslated: "Categorie niet vertaald",
    dishNotTranslated:
      "Gerecht niet vertaald. Voeg vertalingen toe voor alle talen voordat u het menu publiceert.",
    variantsNotTranslated: "Een van de varianten is niet vertaald",
    variantNotTranslated: "Variant is niet vertaald",
    variants: "Varianten",
  },
  menuPdfGenerator: {
    menu: "MENU",
    generatePDFToPrint: "PDF Genereren voor Afdrukken",
  },
  languageSelector: {
    saved: "Opgeslagen",
    changesSaved: "Wijzigingen zijn opgeslagen",
    save: "Opslaan",
  },
  sidebar: {
    menu: "Menu",
    restaurant: "Restaurant",
    QRMenu: "QR Menu",
    edit: "Bewerken",
    restaurantMenu: "Restaurant Menu",
    overview: "Overzicht",
    menuEditor: "Menueditor",
    settings: "Instellingen",
    backToDashboard: "Terug naar Dashboard",
  },
  restaurantDashboard: {
    menuNotFound: "Menu Niet Gevonden",
    restaurant: "Restaurant",
    publish: "Publiceren",
    unpublish: "Depubliceren",
    manageMenu: "Menukaart Beheren",
    settings: "Instellingen",
    availableLanguages: "Beschikbare Menutalen:",
    yourQRCode: "Uw QR-code",
    menuPreview: "Menu Voorbeeld",
    menuPublished: "gepubliceerd",
    menuNotPublished: "niet gepubliceerd",
    defaultLanguage: "Standaard menutaal",
    upgradeAccount: "Abonneer op een plan om uw menu te activeren",
    menuUnpublishedNotification: "Menu is gedepubliceerd",
    menuUnpublishedNotificationDescription:
      "Uw menu is gedepubliceerd. Gebruikers kunnen uw menu niet zien.",
    menuPublishedNotification: "Menu is gepubliceerd",
    menuPublishedNotificationDescription:
      "Uw menu is gepubliceerd. Gebruikers kunnen uw menu zien.",
    viewQRCode: "Bekijk QR-code",
    scanQRCode: "Scan deze QR-code om het menu te bekijken",
    linkCopied: "Link gekopieerd!",
    linkCopiedDesc: "Menu URL gekopieerd naar klembord",
    copyLink: "Link kopiëren",
    qrDownloaded: "QR gedownload!",
    qrDownloadedDesc: "QR-code opgeslagen als PNG",
    downloadQR: "Download QR-code",
    viewLiveMenu: "Bekijk uw live menu",
    editDishes: "Bewerk gerechten en categorieën",
  },
  languageToggle: {
    toggleLanguage: "Taal Wisselen",
  },
  imageUploadInput: {
    restore: "Herstellen",
  },
  cropImageModal: {
    adjustImage: "Afbeelding Aanpassen",
    close: "Sluiten",
  },
  colorModeToggle: {
    toggleTheme: "Thema Wisselen",
    light: "Licht",
    dark: "Donker",
    system: "Systeem",
  },
  landingPage: {
    backgroundAlt: "Achtergrondafbeelding landingspagina",
    section1: {
      header: "Innovatief Online",
      headerHighlight: "Menu",
      headerSuffix: "voor uw Restaurant",
      description:
        "Maak en pas online menu's aan en krijg uw eigen QR-codes om klanten gemak en snelle bestelling te bieden",
      getStarted: "Aan de Slag",
      learnMore: "Meer Informatie",
      featuredOn: "Uitgelicht op",
      productHunt: "Product Hunt",
      heroImageAlt: "Hero afbeelding",
      credit: "Gemaakt door",
    },
    section2: {
      showcaseAlt: "Showcase afbeelding",
      featuresTitle: "Onze Krachtige Functies...",
      restaurantSuccess: "Uw Restaurant Succes!",
      discoverWhy:
        "Ontdek waarom ons project de perfecte oplossing is voor uw restaurant",
      createCustomize: "Maak en pas aan",
      onlineMenus: "online menu's",
      onlineMenusDescription:
        "Maak aantrekkelijke online menu's in een paar eenvoudige stappen. Pas ze aan uw stijl en seizoensgebonden menuwijzigingen aan.",
      generateQR: "Genereer",
      qrCodes: "QR-codes",
      streamlinedOrders: "voor gestroomlijnde bestellingen",
      qrCodesDescription:
        "Genereer unieke QR-codes waarmee uw klanten het menu kunnen scannen en contactloze bestellingen kunnen plaatsen.",
      easyMenu: "Eenvoudig menu",
      priceManagement: "en prijsbeheer",
      menuPriceManagementDescription:
        "Beheer uw menu en prijzen vanaf overal. Update ze in realtime.",
      manageOnlineOrders: "Beheer online bestellingen",
      manageOnlineOrdersDescription:
        "Door gegevens over bestellingen en klantvoorkeuren te verzamelen, kunt u menu's aanpassen aan hun behoeften.",
      enhanceCustomerService: "Verbeter klantenservice",
      enhanceCustomerServiceDescription:
        "Verbeter de servicekwaliteit met een eenvoudiger en intuïtiever online menu.",
      showcaseMobileAlt: "Mobiele showcase afbeelding",
    },
    section3: {
      pricingTitle: "Prijsplannen",
      planPro: "Plan Pro",
      oneMonthFree: "(1 maand gratis proef)",
      enterprise: "Enterprise",
      contactUs: "(Neem contact op)",
    },
    pricing: {
      toggle: {
        monthly: "Maandelijks",
        annually: "Jaarlijks",
      },
      standard: {
        name: "Standaard",
        description: "Innoveer uw eetervaring met online menu's.",
        feature1: "Maak een menu voor uw restaurant",
        feature2: "Toon macronutriënten, allergenen en meer",
        feature3: "Menu Vertalingen",
      },
      enterprise: {
        name: "Enterprise",
        price: "Neem Contact Op",
        yearlyPrice: "Neem Contact Op",
        description: "Beheer alle restaurants met onze krachtige functies.",
        feature1: "Aangepast domein",
        feature2: "Gepersonaliseerde branding",
        feature3: "24/7 Ondersteuning",
        extraBenefits: "Alles in het gratis plan, plus",
      },
    },
    hero: {
      title: "Moderne Restaurant",
      titleHighlight: "QR Menu's",
      subtitle:
        "Ondersteuning voor meerdere talen. Nul afdrukkosten. Directe updates. Maak een menu dat uw klanten scannen, in hun taal lezen en geweldig vinden.",
      saveMoney: "Bespaar Geld",
      noPrintingCosts: "Geen afdrukkosten meer",
      updateInstantly: "Direct Bijwerken",
      changePricesSeconds: "Wijzig prijzen en items in seconden",
      excellentOn: "Uitstekend op",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Begin in 4 Eenvoudige Stappen",
      step1: "Voeg Uw Restaurant Toe",
      step2: "Bouw Uw Menu",
      step3: "Print Uw QR-code",
      step4: "Klanten Scannen & Bestellen",
    },
    features: {
      tagline: "Waarom Restoria QR",
      title: "Bespaar Tijd, Bespaar Geld,",
      titleHighlight: "Bereik Iedereen",
      subtitle:
        "Drie krachtige functies die restaurants helpen slimmer te groeien.",
      multiLanguage: {
        title: "Meertalige",
        titleSuffix: "Menu's",
        description:
          "Bied uw menu aan in 10 talen: Arabisch, Engels, Frans, Spaans, Duits, Italiaans, Portugees, Pools, Nederlands en Grieks. Toeristen en locals kunnen uw menu in hun eigen taal lezen.",
      },
      zeroPrinting: {
        title: "Nul",
        titleSuffix: "Afdrukkosten",
        description:
          "Stop met het herdrukken van menu's elke keer dat prijzen veranderen. Update uw digitale menu één keer en elke klant ziet direct de nieuwste versie.",
      },
      instantUpdates: {
        title: "Directe",
        titleSuffix: "Menu Updates",
        description:
          "Wijzig een gerecht, update een prijs of voeg een foto toe — het duurt seconden. Klanten die uw QR-code scannen zien altijd het nieuwste menu.",
      },
    },
    showcase: {
      tagline: "Voor Restauranteigenaren",
      title: "Beheer Uw Restaurant Slimmer",
      description:
        "Stop met geld verspillen aan gedrukte menu's die verouderd raken. Met Restoria QR update u uw menu één keer en elke klant ziet de nieuwste versie — geen herdruk nodig.",
      feature1: "Update prijzen en items direct",
      feature2: "Elimineer afdrukkosten voor altijd",
      feature3: "10 Talen",
      feature4: "Geen App - Werkt op elke telefoon",
    },
    newPricing: {
      tagline: "Prijsplannen",
      title: "Eenvoudig, Transparant",
      titleHighlight: "Prijzen",
      subtitle:
        "Kies het plan dat bij uw restaurant past. Alle plannen bevatten jaarlijkse facturering zonder verborgen kosten.",
      discount: "-30%",
      mostPopular: "Meest Populair",
      paymentNote:
        "Betaling via bankoverschrijving. Krijg direct toegang tot uw account met flexibele 24-uurs betalingsvoorwaarden.",
      monthly: "Maandelijks",
      yearly: "Jaarlijks",
      perMonth: "/mnd",
      savePercent: "Bespaar 29%",
      tax: "netto prijs",
      starter: {
        name: "Starter",
        subtitle: "1 Restaurant",
        originalPrice: "€99",
        price: "€69",
        monthlyPrice: "€8",
        period: "/jaar",
        description: "Perfect voor restaurants met één locatie",
        feature1: "Beheer 1 restaurant",
        feature2: "Digitaal QR-menu met directe updates",
        feature3: "Meertalige ondersteuning (10 talen)",
        feature4: "Menu categorieën & gerechtvarianten",
        feature5: "Voedingsinfo & dieet tags",
        feature6: "Genereer QR-codes & unieke menu URL",
        feature7: "Publiceer/depubliceer menu's wanneer u wilt",
        buttonText: "7 Dagen Gratis Proberen",
        buttonTextMonthly: "7 Dagen Gratis Proberen",
      },
      pro: {
        name: "Pro",
        subtitle: "Tot 3 Restaurants",
        originalPrice: "€271",
        price: "€190",
        monthlyPrice: "€22",
        period: "/jaar",
        description: "Het beste voor groeiende restaurantgroepen",
        feature1: "Beheer tot 3 restaurants",
        feature2: "Alle Starter functies per restaurant",
        feature3: "Multi-restaurant dashboard",
        feature4: "Gepersonaliseerde onboarding ondersteuning",
        feature5: "Meertalige menu's per restaurant",
        feature6: "QR-code generatie per locatie",
        feature7: "Prioriteit klantenondersteuning",
        buttonText: "Kies Pro",
      },
      business: {
        name: "Business",
        subtitle: "Meer dan 3 Restaurants",
        price: "Aangepast",
        period: "/jaar",
        description: "Ideaal voor franchises & grote groepen",
        feature1: "Beheer 3+ restaurants",
        feature2: "Alle Pro functies",
        feature3: "Flexibele prijsstelling per restaurant",
        feature4: "Aangepaste onboarding & prioriteit ondersteuning",
        feature5: "Meertalige menu's voor alle locaties",
        feature6: "Toegewijd accountbeheer",
        feature7: "Perfect voor franchises",
        buttonText: "Neem Contact Op",
      },
    },
    faqs: {
      tagline: "Vragen?",
      title: "Veelgestelde",
      titleHighlight: "Vragen",
      subtitle: "Alles wat u moet weten over Restoria QR en digitale menu's",
      q1: {
        question: "Hoe bespaart Restoria QR mij geld?",
        answer:
          "Met Restoria QR hoeft u nooit meer menu's te herdrukken. Elke keer dat u een prijs wijzigt, een gerecht toevoegt of uw aanbod bijwerkt, wordt uw digitale menu direct bijgewerkt — zonder extra kosten. Druk één keer af (alleen uw QR-code) en u bent voor altijd klaar.",
      },
      q2: {
        question: "Welke talen ondersteunt Restoria QR?",
        answer:
          "Restoria QR ondersteunt 10 talen: Arabisch, Engels, Frans, Spaans, Duits, Italiaans, Portugees, Pools, Nederlands en Grieks. Uw klanten tikken simpelweg om van taal te wisselen — perfect voor toeristische gebieden.",
      },
      q3: {
        question: "Hoe snel kan ik mijn menu bijwerken?",
        answer:
          "Direct. Wijzig een prijs, markeer een item als uitverkocht of voeg een nieuw gerecht toe — het duurt slechts seconden. Zodra u opslaat, ziet elke klant die uw QR-code scant direct het bijgewerkte menu.",
      },
      q4: {
        question: "Moeten mijn klanten een app downloaden?",
        answer:
          "Nee. Klanten scannen simpelweg uw QR-code met de camera van hun telefoon en uw menu opent direct in hun browser. Geen downloads, geen aanmeldingen — gewoon een directe, soepele ervaring.",
      },
      q5: {
        question: "Is er een gratis plan om mee te beginnen?",
        answer:
          "Ja! Ons gratis Starter plan laat u een basismenu maken met tot 10 items en één QR-code. Het is de perfecte manier om Restoria QR te proberen voordat u upgrade.",
      },
      q6: {
        question: "Kan ik foto's toevoegen aan mijn menu-items?",
        answer:
          "Absoluut. Upload foto's voor elk menu-item om uw gerechten onweerstaanbaar te laten lijken. Foto's van hoge kwaliteit helpen klanten sneller beslissen.",
      },
    },
    cta: {
      title: "Wij Digitaliseren Uw Menu Voor U",
      subtitle:
        "Heeft u een papieren menu of menuboek? Stuur het naar ons via e-mail en ons team zal het omzetten in een prachtig digitaal menu — klaar voor QR-codes en directe updates.",
      contactUs: "Neem Contact Op",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Opgeslagen",
    changeSavedDescription: "Wijzigingen zijn opgeslagen",
    save: "Opslaan",
  },
  notFound: {
    title: "Pagina niet gevonden",
    goBack: "Ga terug naar de hoofdpagina",
  },
  errorPage: {
    title: "Er is een Fout Opgetreden",
    description:
      "Onze excuses! Als het probleem aanhoudt, neem contact met ons op via",
    tryAgain: "Probeer Opnieuw",
    goBack: "Ga terug naar de hoofdpagina",
  },
  tags: {
    keto: "Keto",
    vegan: "Veganistisch",
    vegetarian: "Vegetarisch",
    glutenFree: "Glutenvrij",
    lactoseFree: "Lactosevrij",
    lowCarb: "Koolhydraatarm",
    highProtein: "Eiwitrijk",
    lowFat: "Vetarm",
    highFiber: "Vezelrijk",
    sugarFree: "Suikervrij",
    organic: "Biologisch",
  },
  dishVariantForm: {
    variantName: "Variantnaam",
    variantDescription: "Variantbeschrijving",
    priceInPLN: "Prijs",
    variantNamePlaceholder: "Combodoos",
    variantDescriptionPlaceholder: "Combodoos bevat friet en een drankje.",
  },
  addDishVariantButton: {
    edit: "Bewerken",
    addVariant: "Variant Toevoegen",
    editVariant: "Variant Bewerken",
  },
  globalMetadata: {
    title: "Online Menu voor uw Restaurant",
    description:
      "Maak en pas online menu's aan en genereer uw eigen QR-codes voor gemak en snelle bestelling.",
    keywords: "menu, restaurant, online, QR, bestellingen, eten",
    category: "Restaurant",
    openGraph: {
      title: "Online Menu voor uw Restaurant",
      description:
        "Maak en pas online menu's aan en genereer uw eigen QR-codes.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - maak uw online menu",
      locale: "nl_NL",
    },
    twitter: {
      title: "Online Menu voor uw Restaurant",
      description:
        "Maak en pas online menu's aan en genereer uw eigen QR-codes.",
    },
  },
  googleReviewGuideModal: {
    title: "Hoe voeg ik een Google review link toe aan mijn menu?",
    step: "Stap {step}",
    description:
      "Maak een Google review link voor uw restaurant en voeg deze toe aan uw menu.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Vind uw restaurant op Google Maps",
      step2: "2. Klik op 'Schrijf een review'",
      step3: "3. Kopieer de link en plak deze in het 'Google Review Link' veld",
    },
    googleDashboard: {
      name: "Google Mijn Bedrijf Dashboard",
      step1: "Ga naar het Google Mijn Bedrijf dashboard",
      step2:
        "Als u meerdere locaties heeft, selecteer de locatie waarvoor u een review link wilt toevoegen.",
      step3: "Klik op 'Home' in het linkermenu",
      step4: "Klik op 'Meer reviews krijgen'",
      step5: "Kopieer de link uit de adresbalk.",
      step6: "Plak de link in het 'Google Review Link' veld",
    },
    ready: "Klaar!",
  },
  socialMediaForm: {
    title: "Social Media",
    facebookPlaceholder: "Facebook Link",
    instagramPlaceholder: "Instagram Link",
    googlePlaceholder: "Google Review Link",
    save: "Opslaan",
    description:
      "Voeg links naar uw social media toe om het bereik van uw restaurant te vergroten.",
    updatedToastTitle: "Social media links bijgewerkt",
    updatedToastDescription: "Uw social media links zijn succesvol bijgewerkt",
  },
  toastCommon: {
    errorTitle: "Fout",
    errorDescription: "Er is iets misgegaan",
  },
  menuPrintCreator: {
    title: "QR-code Kaart Maker",
    socialMediaLabel: "Social Media",
    socialMediaDescription:
      "Voeg uw social media handles toe aan uw menu om uw volgers te vergroten.",
    instagramHandlePlaceholder: "Instagram Handle",
    facebookHandlePlaceholder: "Facebook Handle",
    wifiPasswordLabel: "Wifi Wachtwoord",
    wifiPasswordDescription:
      "Als u een wifi wachtwoord heeft, voeg het toe aan uw menu om het voor klanten gemakkelijker te maken om te verbinden.",
    wifiPasswordPlaceholder: "Uw wifi wachtwoord",
    restaurantNameLabel: "Restaurantnaam Toevoegen",
    qrCodeEnabledLabel: "Logo in QR-code Opnemen",
  },
  billing: {
    heading: "Facturering",
    description: "Beheer uw factureringsinformatie en abonnementsplan.",
    cancel: "Annuleren",
    areYouSureYouWantToCancelSubscription:
      "Weet u zeker dat u uw abonnement wilt annuleren?",
    sadToSeeYouGo:
      "We vinden het jammer dat u weggaat :(, als u feedback heeft die ons kan helpen verbeteren, schrijf ons: support@restoriaqr.com",
    continue: "Doorgaan",
    plan: "Plan",
    trialDaysRemaining: "{{days}}-dagen proefperiode",
    currentPeriod: "Huidige Periode",
    nextBillingDate: "Volgende Factuurdatum",
    startedAt: "Lid Sinds",
    viewPlans: "Bekijk Plannen",
    scheduleCancellation: "Plan Annulering",
    confirmCancellation: "Bevestig Annulering",
    scheduling: "Plannen...",
    cancellationNote:
      "Uw abonnement blijft actief tot het einde van de huidige factureringsperiode.",
    cancellationScheduled: "Annulering Gepland",
    cancellationScheduledTitle: "Annulering Gepland",
    cancellationScheduledMessage:
      "Uw abonnement staat gepland voor annulering op {{date}}",
    subscriptionPlan: "Abonnementsplan",
    subscriptionDescription:
      "Online menu en QR-code voor uw klanten om te scannen.",
    youAreCurrentlyOn: {
      firstPart: "Uw plan: ",
      premium: "premium",
      free: "gratis",
    },
    customerPortal: {
      goTo: "Ga naar uw klantenportaal om uw abonnement te beheren.",
      description:
        "Bekijk betalingsgeschiedenis, download facturen en beheer abonnementen en betaalmethoden.",
      title: "Klantenportaal",
    },
  },
  contactUsCard: {
    title:
      "Geef ons uw huidige menu en wij regelen alles—van ontwerp en integratie tot setup.",
    subtitle:
      "Ons team staat klaar om u te helpen. Vertrouw op onze Menu QR Creator service.",
    contactUs: "Neem contact met ons op:",
  },
  affiliates: {
    title: "Partners",
    description: "Beheer uw partnersysteem",
    comingSoon: "Binnenkort beschikbaar!",
  },
  transactions: {
    heading: "Transacties",
    description: "Bekijk uw betalingsgeschiedenis en facturen.",
    paymentHistory: "Betalingsgeschiedenis",
    historyDescription: "Al uw betalingen en facturen van Paddle.",
    date: "Datum",
    invoice: "Factuur",
    product: "Product",
    status: "Status",
    amount: "Bedrag",
    noTransactions: "Nog geen transacties",
    noTransactionsDescription:
      "Uw betalingsgeschiedenis verschijnt hier na uw eerste aankoop.",
  },
  notifications: {
    menuNotFound: "Menu niet gevonden",
    subscriptionCancelled: "Abonnement geannuleerd",
    subscriptionCancelledDescription:
      "Voel u vrij om ons feedback te geven! support@restoriaqr.com",
    somethingWentWrong: "Er is iets misgegaan.",
    tryAgainLater: "Probeer het later opnieuw.",
    dishSaved: "Gerecht succesvol opgeslagen",
    dishSavedDescription: "Uw gerecht is bijgewerkt",
  },
  footer: {
    description:
      "Maak mooie digitale menu's en QR-codes voor uw restaurant. De moderne manier om uw aanbod te presenteren.",
    product: "Product",
    aboutUs: "Over ons",
    whatWeDo: "Wat we doen",
    contactUs: "Neem contact op",
    followUs: "Volg ons",
    legal: "Juridisch",
    privacyPolicy: "Privacybeleid",
    termsAndConditions: "Algemene Voorwaarden",
    refundPolicy: "Terugbetalingsbeleid",
    discordCommunity: "Discord community",
    twitterPage: "Twitter pagina",
    ventures: "Miłosz Jankiewicz ventures.",
    allRightsReserved: "© {{year}} Restoria QR. Alle rechten voorbehouden.",
  },
  paymentSuccess: {
    title: "Betaling geslaagd",
    message: "Gelukt! Je betaling is voltooid en alles is klaar.",
    goToDashboard: "Ga naar dashboard",
    poweredBy: "Powered by",
  },
  restaurantProfile: {
    allCategories: "Alle Categorieën",
    noDishes: "Geen gerechten beschikbaar in deze categorie.",
    welcomeMessage: "Welkom in ons restaurant! Ontdek ons heerlijke menu.",
  },
  dishDetails: {
    close: "Sluiten",
    nutritionalInfo: "Voedingsinformatie",
    calories: "Calorieën",
    protein: "Eiwitten",
    carbs: "Koolhydraten",
    fat: "Vetten",
    weight: "Gewicht",
    ingredients: "Ingrediënten",
    noAdditionalInfo: "Geen aanvullende informatie beschikbaar",
  },
  legal: {
    general: {
      lastUpdated: "Laatst bijgewerkt: 4 februari 2026",
      contactPhone: "Contacttelefoon",
    },
    privacy: {
      title: "Privacybeleid",
      intro: {
        title: "1. Inleiding",
        content:
          "Welkom bij Restoria QR. Wij zijn toegewijd aan het beschermen van uw persoonlijke informatie.",
      },
      sections: {
        infoCollect: {
          title: "2. Informatie die We Verzamelen",
          content:
            "Wij verzamelen informatie die u direct aan ons verstrekt...",
        },
        howUse: {
          title: "3. Hoe We Uw Informatie Gebruiken",
          content:
            "Wij gebruiken uw informatie om onze services te leveren en te verbeteren...",
        },
        payment: {
          title: "4. Betalingsverwerking",
          content:
            "Alle betalingstransacties worden verwerkt door Paddle.com Market Limited...",
        },
        dataSharing: {
          title: "5. Delen van Gegevens",
          content: "Wij kunnen uw informatie delen met dienstverleners...",
        },
        retention: {
          title: "6. Gegevensbewaring",
          content:
            "Wij bewaren uw persoonlijke informatie zo lang als nodig...",
        },
        rights: {
          title: "7. Uw Rechten (AVG)",
          content: "Als u in de EER woont, heeft u specifieke rechten...",
        },
        contact: {
          title: "13. Contact",
          content:
            "Als u vragen heeft over dit Privacybeleid, neem contact met ons op.",
        },
      },
    },
    terms: {
      title: "Algemene Voorwaarden",
      intro: {
        title: "1. Akkoord met Voorwaarden",
        content:
          "Door Restoria QR te bezoeken of te gebruiken, gaat u akkoord met deze Voorwaarden...",
      },
      sections: {
        desc: {
          title: "2. Beschrijving van de Service",
          content:
            "Restoria QR biedt een cloudgebaseerd digitaal menumanagementsysteem...",
        },
        account: {
          title: "3. Accountregistratie",
          content:
            "Om de Service te gebruiken, moet u accurate informatie verstrekken.",
        },
        payment: {
          title: "4. Abonnement en Betalingen",
          content:
            "Alle betalingen worden verwerkt door Paddle.com Market Limited.",
        },
        cancel: {
          title: "5. Annulering en Terugbetalingen",
          content: "U kunt uw abonnement op elk moment annuleren.",
        },
        content: {
          title: "6. Gebruikersinhoud",
          content: "U behoudt alle rechten op de inhoud die u uploadt.",
        },
        termination: {
          title: "10. Beëindiging",
          content:
            "Wij kunnen uw account onmiddellijk opschorten als u deze Voorwaarden schendt.",
        },
      },
    },
    refund: {
      title: "Terugbetalingsbeleid",
      intro: {
        title: "1. Overzicht",
        content:
          "Bij Restoria QR willen we dat u volledig tevreden bent. Alle betalingen worden verwerkt door Paddle.",
      },
      sections: {
        trial: {
          title: "2. Gratis Proefperiode",
          content:
            "We bieden een gratis proefperiode van 7 dagen voor het Starter-plan.",
        },
        eligibility: {
          title: "3. Terugbetalingsvoorwaarden",
          content:
            "We bieden een 14-dagen geld-terug-garantie voor nieuwe abonnees.",
        },
        request: {
          title: "4. Terugbetaling Aanvragen",
          content:
            "Neem contact op met ons supportteam via support@restoriaqr.com.",
        },
        processing: {
          title: "5. Verwerking Terugbetalingen",
          content:
            "Terugbetalingen worden verwerkt via Paddle binnen 5-10 werkdagen.",
        },
      },
    },
  },
};

export default messages;
