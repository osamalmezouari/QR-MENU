import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Accedi",
    emailLabel: "Email",
    passwordLabel: "Password",
    submitButton: "Accedi",
    forgotPasswordButton: "Password dimenticata?",
    registerButton: "Registrati",
  },
  register: {
    title: "Registrati",
    submitButton: "Registrati",
    loginButton: "Accedi",
    checkYourEmailForConfirmation: "Controlla la tua email per la conferma",
  },
  resetPassword: {
    title: "Reimposta Password",
    emailLabel: "Email",
    resetButton: "Reimposta",
    checkYourEmailToReset: "Controlla la tua email per reimpostare la password",
    checkYourEmail: "Controlla la tua email",
    passwordChangedSuccesfully: "Password modificata con successo",
  },
  commonValidation: {
    required: "Questo campo è obbligatorio",
    email: "Questo campo deve essere un indirizzo email valido",
    passwordConfirm: "Le password devono corrispondere",
  },
  common: {
    emailLabel: "Email",
    passwordLabel: "Password",
    passwordConfirmLabel: "Conferma password",
    backButton: "Indietro",
    noTranslation: "Nessuna traduzione",
    passwordSpecialCharacterValidation:
      "La password deve contenere un carattere speciale",
    passwordLengthValidation: "La password deve contenere almeno 8 caratteri",
    passwordUppercaseValidation:
      "La password deve contenere una lettera maiuscola",
    passwordLowercaseValidation:
      "La password deve contenere una lettera minuscola",
    passwordConfirmationValidation: "Le password devono corrispondere",
    confirmYourEmail: "Conferma la tua email",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "Ristoranti",
    headingText: "Crea e gestisci i tuoi ristoranti.",
    createMenu: "Crea Ristorante",
    noMenusCreated: "Nessun ristorante creato",
    noMenusCreatedDescription: "Non hai ancora creato nessun ristorante",
    restaurantsUsed: "ristoranti",
    upgradePlan: "Aggiorna Piano",
    subscribeToPlan: "Abbonati a un Piano",
    limitReached:
      "Hai raggiunto il limite di ristoranti del tuo piano. Aggiorna per crearne di più.",
    noSubscription:
      "Hai bisogno di un abbonamento attivo per creare ristoranti. Per favore abbonati a un piano.",
  },
  menuCard: {
    published: "Pubblicato",
    notPublished: "Non Pubblicato",
  },
  dashboardSidenav: {
    menus: "Ristoranti",
    billing: "Fatturazione",
    transactions: "Transazioni",
    affiliates: "Affiliati",
    settings: "Impostazioni",
  },
  settingsPage: {
    headerDescription: "Gestisci le impostazioni del tuo account",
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
    header: "Crea",
    title: "Crea il tuo ristorante",
  },
  editMenu: {
    header: "Modifica",
    title: "Modifica il tuo ristorante",
  },
  menuOperations: {
    editMenu: "Modifica menu",
    deleteMenu: "Elimina menu",
    areYouSureYouWantToDeleteThisMenu:
      "Sei sicuro di voler eliminare questo menu?",
    itCannotBeUndone: "Questa operazione non può essere annullata",
    cancel: "Annulla",
    delete: "Elimina",
    open: "Apri",
    menuDeleted: "Menu eliminato",
    menuDeletedDescription: "Il tuo menu è stato eliminato con successo",
  },
  addCategoryButton: {
    addCategory: "Aggiungi categoria",
    editCategory: "Modifica categoria",
    edit: "Modifica",
  },
  addDishButton: {
    addDish: "Aggiungi piatto",
    editDish: "Modifica piatto",
    edit: "Modifica",
  },
  categoryForm: {
    isVisible: "Visibile sul menu",
    save: "Salva",
  },
  deleteDishButton: {
    delete: "Elimina",
    deleteDish: "Elimina piatto",
    areYouSureYouWantToDeleteThisDish:
      "Sei sicuro di voler eliminare questo piatto?",
    cancel: "Annulla",
  },
  deleteVariantButton: {
    delete: "Elimina",
    deleteVariant: "Elimina variante",
    areYouSureYouWantToDeleteThisVariant:
      "Sei sicuro di voler eliminare questa variante?",
    cancel: "Annulla",
  },
  dishForm: {
    descriptionPlaceholder: "Pierogi russi con cipolle fritte e pancetta.",
    dishName: "Nome piatto",
    dishDescription: "Descrizione piatto",
    priceInPLN: "Prezzo",
    dishPhoto: "Foto piatto",
    categoryLabel: "Categoria",
    macronutrientsButton: "Macronutrienti",
    calories: "Calorie",
    protein: "Proteine (g)",
    carbs: "Carboidrati (g)",
    fat: "Grassi (g)",
    weight: "Peso (g)",
    macronutrientsDescription:
      "Questi campi sono opzionali. I tuoi clienti lo apprezzeranno!",
    ingredientsLabel: "Ingredienti",
    ingredientsPlaceholder: "Digita per aggiungere ingredienti...",
    addIngredient: "Aggiungi",
    isVisible: "Visibile sul menu",
  },
  menuForm: {
    save: "Salva",
    menuLogoImage: "Logo del ristorante",
    backgroundImage: "Immagine di sfondo del ristorante",
    nameOfRestaurant: "Nome del ristorante",
    city: "Città",
    streetAndNumber: "Via e numero",
    phoneNumber: "Numero di telefono",
    currencySymbol: "Simbolo valuta",
  },
  userAccountNav: {
    dashboard: "Pannello",
    settings: "Impostazioni",
    billing: "Fatturazione",
    logout: "Esci",
  },
  navbar: {
    login: "Accedi",
    home: "Home",
    dashboard: "Pannello",
    features: "Funzionalità",
    pricing: "Prezzi",
    faqs: "FAQ",
    contact: "Contatti",
  },
  menuCreator: {
    changeLanguage: "Cambia lingua",
    noDishes: "Nessun piatto",
    noDishesDescription: "Non hai ancora creato piatti per questa categoria.",
    AddDishesToCategory: "Aggiungi piatti alla categoria",
    noCategory: "Nessuna categoria",
    dishesList: "Lista piatti",
    categoryNotTranslated: "Categoria non tradotta",
    dishNotTranslated:
      "Piatto non tradotto. Aggiungi le traduzioni per tutte le lingue prima di pubblicare il menu.",
    variantsNotTranslated: "Una delle varianti non è tradotta",
    variantNotTranslated: "La variante non è tradotta",
    variants: "Varianti",
  },
  menuPdfGenerator: {
    menu: "MENU",
    generatePDFToPrint: "Genera PDF per la stampa",
  },
  languageSelector: {
    saved: "Salvato",
    changesSaved: "Le modifiche sono state salvate",
    save: "Salva",
  },
  sidebar: {
    menu: "Menu",
    restaurant: "Ristorante",
    QRMenu: "Menu QR",
    edit: "Modifica",
    restaurantMenu: "Menu del Ristorante",
    overview: "Panoramica",
    menuEditor: "Editor Menu",
    settings: "Impostazioni",
    backToDashboard: "Torna alla dashboard",
  },
  restaurantDashboard: {
    menuNotFound: "Menu non trovato",
    restaurant: "Ristorante",
    publish: "Pubblica",
    unpublish: "Annulla pubblicazione",
    manageMenu: "Gestisci menu",
    settings: "Impostazioni",
    availableLanguages: "Lingue disponibili per il menu:",
    yourQRCode: "Il tuo codice QR",
    menuPreview: "Anteprima menu",

    menuPublished: "pubblicato",
    menuNotPublished: "non pubblicato",
    defaultLanguage: "Lingua predefinita del menu",
    upgradeAccount: "Abbonati a un piano per attivare il tuo menu",
    menuUnpublishedNotification: "Il menu è stato annullato",
    menuUnpublishedNotificationDescription:
      "Il tuo menu è stato annullato. Gli utenti non potranno vedere il tuo menu.",
    menuPublishedNotification: "Il menu è stato pubblicato",
    menuPublishedNotificationDescription:
      "Il tuo menu è stato pubblicato. Gli utenti potranno vedere il tuo menu.",
    viewQRCode: "Visualizza codice QR",
    scanQRCode: "Scansiona questo codice QR per vedere il tuo menu",
    linkCopied: "Link copiato!",
    linkCopiedDesc: "URL del menu copiato negli appunti",
    copyLink: "Copia link",
    qrDownloaded: "QR scaricato!",
    qrDownloadedDesc: "Codice QR salvato come PNG",
    downloadQR: "Scarica codice QR",
    viewLiveMenu: "Visualizza il tuo menu live",
    editDishes: "Modifica piatti e categorie",
  },
  languageToggle: {
    toggleLanguage: "Cambia lingua",
  },
  imageUploadInput: {
    restore: "Ripristina",
  },
  cropImageModal: {
    adjustImage: "Regola immagine",
    close: "Chiudi",
  },
  colorModeToggle: {
    toggleTheme: "Cambia tema",
    light: "Chiaro",
    dark: "Scuro",
    system: "Sistema",
  },
  landingPage: {
    backgroundAlt: "Immagine di sfondo della pagina principale",
    section1: {
      header: "Menu online",
      headerHighlight: "innovativo",
      headerSuffix: "per il tuo ristorante",
      description:
        "Crea e personalizza menu online e ottieni i tuoi codici QR per offrire ai clienti comodità e ordinazioni rapide",
      getStarted: "Inizia",
      learnMore: "Scopri di più",
      featuredOn: "Presente su",
      productHunt: "Product Hunt",
      heroImageAlt: "Immagine principale",
      credit: "Creato da",
    },
    section2: {
      showcaseAlt: "Immagine vetrina",
      featuresTitle: "Le nostre potenti funzionalità...",
      restaurantSuccess: "Il successo del tuo ristorante!",
      discoverWhy:
        "Scopri perché il nostro progetto è la soluzione perfetta per il tuo ristorante",
      createCustomize: "Crea e personalizza",
      onlineMenus: "menu online",
      onlineMenusDescription:
        "Crea menu online accattivanti in pochi semplici passaggi. Personalizzali secondo il tuo stile e i cambiamenti stagionali del menu, senza conoscenze tecniche.",
      generateQR: "Genera",
      qrCodes: "codici QR",
      streamlinedOrders: "per ordini semplificati",
      qrCodesDescription:
        "Genera codici QR unici che permettono ai tuoi clienti di scansionare il menu e fare ordini contactless. Questo velocizza il servizio e migliora la sicurezza.",
      easyMenu: "Gestione facile del menu",
      priceManagement: "e dei prezzi",
      menuPriceManagementDescription:
        "Controlla il tuo menu e i prezzi da qualsiasi luogo. Aggiornali in tempo reale, rispondendo ai cambiamenti del mercato e stagionali.",
      manageOnlineOrders: "Gestisci ordini online",
      manageOnlineOrdersDescription:
        "Raccogliendo dati sugli ordini e le preferenze dei clienti, puoi personalizzare menu, offerte promozionali e servizi in base alle loro esigenze, portando a fedeltà e profitti.",
      enhanceCustomerService: "Migliora il servizio clienti",
      enhanceCustomerServiceDescription:
        "Migliora la qualità del servizio con un menu online più facile e intuitivo. I tuoi clienti ottengono un accesso più rapido e personalizzato ai piatti.",
      showcaseMobileAlt: "Immagine vetrina mobile",
    },
    section3: {
      pricingTitle: "Piani tariffari",
      planPro: "Piano Pro",
      oneMonthFree: "(1 mese di prova gratuita)",
      enterprise: "Enterprise",
      contactUs: "(Contattaci)",
    },
    pricing: {
      toggle: {
        monthly: "Mensile",
        annually: "Annuale",
      },
      standard: {
        name: "Standard",
        description: "Innova la tua esperienza culinaria con menu online.",
        feature1: "Crea un menu per il tuo ristorante",
        feature2: "Mostra macronutrienti, allergeni e altro",
        feature3: "Traduzioni del menu",
      },
      enterprise: {
        name: "Enterprise",
        price: "Contattaci",
        yearlyPrice: "Contattaci",
        description:
          "Gestisci tutti i ristoranti con le nostre potenti funzionalità e integrazioni.",
        feature1: "Dominio personalizzato",
        feature2: "Branding personalizzato",
        feature3: "Supporto 24/7",
        extraBenefits: "Tutto nel piano gratuito, più",
      },
    },
    // Nuovo contenuto della pagina principale
    hero: {
      title: "Menu QR Moderni",
      titleHighlight: "per Ristoranti",
      subtitle:
        "Supporto multilingue. Zero costi di stampa. Aggiornamenti istantanei. Crea un menu che i tuoi clienti scansionano, leggono nella loro lingua e adorano.",
      saveMoney: "Risparmia Denaro",
      noPrintingCosts: "Niente più costi di stampa",
      updateInstantly: "Aggiorna Istantaneamente",
      changePricesSeconds: "Modifica prezzi e articoli in secondi",
      excellentOn: "Eccellente su",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Inizia in 4 Semplici Passi",
      step1: "Aggiungi il Tuo Ristorante",
      step2: "Crea il Tuo Menu",
      step3: "Stampa il Tuo Codice QR",
      step4: "I Clienti Scansionano e Ordinano",
    },
    features: {
      tagline: "Perché Restoria QR",
      title: "Risparmia Tempo, Risparmia Denaro,",
      titleHighlight: "Raggiungi Tutti",
      subtitle:
        "Tre potenti funzionalità che aiutano i ristoranti a crescere in modo intelligente.",
      multiLanguage: {
        title: "Menu",
        titleSuffix: "Multilingue",
        description:
          "Offri il tuo menu in 10 lingue: arabo, inglese, francese, spagnolo, tedesco, italiano, portoghese, polacco, olandese e greco. Turisti e locali possono leggere il tuo menu nella loro lingua.",
      },
      zeroPrinting: {
        title: "Zero",
        titleSuffix: "Costi di Stampa",
        description:
          "Smetti di ristampare menu ogni volta che cambiano i prezzi. Aggiorna il tuo menu digitale una volta e ogni cliente vede istantaneamente l'ultima versione.",
      },
      instantUpdates: {
        title: "Aggiornamenti",
        titleSuffix: "Istantanei del Menu",
        description:
          "Cambia un piatto, aggiorna un prezzo o aggiungi una foto — ci vogliono secondi. I clienti che scansionano il tuo codice QR vedono sempre il menu più aggiornato.",
      },
    },
    showcase: {
      tagline: "Per i Proprietari di Ristoranti",
      title: "Gestisci il Tuo Ristorante in Modo Più Intelligente",
      description:
        "Smetti di sprecare soldi in menu stampati che diventano obsoleti. Con Restoria QR, aggiorni il tuo menu una volta e ogni cliente vede l'ultima versione — senza ristampe.",
      feature1: "Aggiorna prezzi e articoli istantaneamente",
      feature2: "Elimina i costi di stampa per sempre",
      feature3: "10 Lingue",
      feature4: "Nessuna App - Funziona su qualsiasi telefono",
    },
    newPricing: {
      tagline: "Piani Tariffari",
      title: "Semplice, Trasparente",
      titleHighlight: "Prezzi",
      subtitle:
        "Scegli il piano adatto al tuo ristorante. Tutti i piani includono fatturazione annuale senza costi nascosti.",
      discount: "-30%",
      mostPopular: "Più Popolare",
      paymentNote:
        "Pagamento tramite bonifico bancario. Accesso immediato al tuo account con termini di pagamento flessibili di 24 ore.",
      monthly: "Mensile",
      yearly: "Annuale",
      perMonth: "/mese",
      savePercent: "Risparmia 29%",
      tax: "prezzo netto",
      starter: {
        name: "Starter",
        subtitle: "1 Ristorante",
        originalPrice: "€99",
        price: "€69",
        monthlyPrice: "€8",
        period: "/anno",
        description: "Perfetto per ristoranti con una singola sede",
        feature1: "Gestisci 1 ristorante",
        feature2: "Menu QR digitale con aggiornamenti istantanei",
        feature3: "Supporto multilingue (10 lingue)",
        feature4: "Categorie menu e varianti piatti",
        feature5: "Info nutrizionali e tag dietetici",
        feature6: "Genera codici QR e URL menu unico",
        feature7: "Pubblica/annulla menu in qualsiasi momento",
        buttonText: "Prova Gratuita 7 Giorni",
        buttonTextMonthly: "Prova Gratuita 7 Giorni",
      },
      pro: {
        name: "Pro",
        subtitle: "Fino a 3 Ristoranti",
        originalPrice: "€271",
        price: "€190",
        monthlyPrice: "€22",
        period: "/anno",
        description: "Ideale per gruppi di ristoranti in crescita",
        feature1: "Gestisci fino a 3 ristoranti",
        feature2: "Tutte le funzionalità Starter per ristorante",
        feature3: "Dashboard multi-ristorante",
        feature4: "Supporto onboarding personalizzato",
        feature5: "Menu multilingue per ristorante",
        feature6: "Generazione codice QR per sede",
        feature7: "Supporto clienti prioritario",
        buttonText: "Scegli Pro",
      },
      business: {
        name: "Business",
        subtitle: "Più di 3 Ristoranti",
        price: "Personalizzato",
        period: "/anno",
        description: "Ideale per franchising e grandi gruppi",
        feature1: "Gestisci 3+ ristoranti",
        feature2: "Tutte le funzionalità Pro",
        feature3: "Prezzi flessibili per ristorante",
        feature4: "Onboarding personalizzato e supporto prioritario",
        feature5: "Menu multilingue per tutte le sedi",
        feature6: "Gestione account dedicata",
        feature7: "Perfetto per i franchising",
        buttonText: "Contatta Vendite",
      },
    },
    faqs: {
      tagline: "Hai Domande?",
      title: "Domande",
      titleHighlight: "Frequenti",
      subtitle: "Tutto quello che devi sapere su Restoria QR e i menu digitali",
      q1: {
        question: "Come mi fa risparmiare denaro Restoria QR?",
        answer:
          "Con Restoria QR, non dovrai mai più ristampare menu. Ogni volta che cambi un prezzo, aggiungi un piatto o aggiorni le tue offerte, il tuo menu digitale si aggiorna istantaneamente — senza costi aggiuntivi. Stampa una volta (solo il tuo codice QR) e hai finito per sempre.",
      },
      q2: {
        question: "Quali lingue supporta Restoria QR?",
        answer:
          "Restoria QR supporta 10 lingue: arabo, inglese, francese, spagnolo, tedesco, italiano, portoghese, polacco, olandese e greco. I tuoi clienti semplicemente toccano per cambiare lingua — perfetto per le zone turistiche.",
      },
      q3: {
        question: "Quanto velocemente posso aggiornare il mio menu?",
        answer:
          "Istantaneamente. Cambia un prezzo, segna un articolo come esaurito o aggiungi un nuovo piatto — ci vogliono solo secondi. Appena salvi, ogni cliente che scansiona il tuo codice QR vede immediatamente il menu aggiornato.",
      },
      q4: {
        question: "I miei clienti devono scaricare un'app?",
        answer:
          "No. I clienti semplicemente scansionano il tuo codice QR con la fotocamera del telefono e il tuo menu si apre direttamente nel browser. Nessun download, nessuna registrazione — solo un'esperienza istantanea e fluida.",
      },
      q5: {
        question: "C'è un piano gratuito per iniziare?",
        answer:
          "Sì! Il nostro piano Starter gratuito ti permette di creare un menu base con fino a 10 articoli e un codice QR. È il modo perfetto per provare Restoria QR prima di passare a un piano superiore.",
      },
      q6: {
        question: "Posso aggiungere foto ai miei articoli del menu?",
        answer:
          "Assolutamente. Carica foto per qualsiasi articolo del menu per rendere i tuoi piatti irresistibili. Le immagini di alta qualità aiutano i clienti a decidere più velocemente.",
      },
    },
    cta: {
      title: "Digitalizziamo il Tuo Menu Per Te",
      subtitle:
        "Hai un menu cartaceo o un libretto menu? Invialo via email e il nostro team lo trasformerà in un bellissimo menu digitale — pronto per i codici QR e gli aggiornamenti istantanei.",
      contactUs: "Contattaci",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Salvato",
    changeSavedDescription: "Le modifiche sono state salvate",
    save: "Salva",
  },
  notFound: {
    title: "Pagina non trovata",
    goBack: "Torna alla pagina principale",
  },
  errorPage: {
    title: "Si è verificato un errore",
    description: "Ci scusiamo! Se il problema persiste, contattaci a",
    tryAgain: "Riprova",
    goBack: "Torna alla pagina principale",
  },
  tags: {
    keto: "Keto",
    vegan: "Vegano",
    vegetarian: "Vegetariano",
    glutenFree: "Senza glutine",
    lactoseFree: "Senza lattosio",
    lowCarb: "Basso contenuto di carboidrati",
    highProtein: "Alto contenuto di proteine",
    lowFat: "Basso contenuto di grassi",
    highFiber: "Alto contenuto di fibre",
    sugarFree: "Senza zucchero",
    organic: "Biologico",
  },
  dishVariantForm: {
    variantName: "Nome variante",
    variantDescription: "Descrizione variante",
    priceInPLN: "Prezzo",
    variantNamePlaceholder: "Combo box",
    variantDescriptionPlaceholder:
      "Il combo box include patatine e una bevanda.",
  },
  addDishVariantButton: {
    edit: "Modifica",
    addVariant: "Aggiungi variante",
    editVariant: "Modifica variante",
  },
  globalMetadata: {
    title: "Menu online per il tuo ristorante",
    description:
      "Crea e personalizza menu online e genera i tuoi codici QR per offrire ai clienti comodità e ordinazioni rapide.",
    keywords:
      "menu, ristorante, online, QR, ordini, ristorazione, ristoranti, cibo, ristorante, gastronomia",
    category: "Ristorante",
    openGraph: {
      title: "Menu online per il tuo ristorante",
      description:
        "Crea e personalizza menu online e genera i tuoi codici QR per offrire ai clienti comodità e ordinazioni rapide.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - crea il tuo menu online",
      locale: "it_IT",
    },
    twitter: {
      title: "Menu online per il tuo ristorante",
      description:
        "Crea e personalizza menu online e genera i tuoi codici QR per offrire ai clienti comodità e ordinazioni rapide.",
    },
  },
  googleReviewGuideModal: {
    title: "Come aggiungere un link per le recensioni Google al tuo menu?",
    step: "Passo {step}",
    description:
      "Crea un link per le recensioni Google per il tuo ristorante e aggiungilo al tuo menu. In questo modo i tuoi clienti potranno lasciare una recensione per il tuo ristorante su Google.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Trova il tuo ristorante su Google Maps",
      step2: "2. Clicca su 'Scrivi una recensione'",
      step3:
        "3. Copia il link dalla barra degli indirizzi e incollalo nel campo 'Link recensione Google' nella scheda 'Ristorante' dell'editor del menu",
    },
    googleDashboard: {
      name: "Dashboard Google My Business",
      step1: "Vai alla dashboard di Google My Business",
      step2:
        "Se hai più sedi, seleziona la sede a cui vuoi aggiungere un link per le recensioni.",
      step3: "Clicca su 'Home' nel menu a sinistra",
      step4: "Clicca su 'Ottieni più recensioni'",
      step5: "Copia il link dalla barra degli indirizzi. ",
      step6:
        "Incolla il link nel campo 'Link recensione Google' nella scheda 'Ristorante' dell'editor del menu",
    },
    ready: "Pronto!",
  },
  socialMediaForm: {
    title: "Social Media",
    facebookPlaceholder: "Link Facebook",
    instagramPlaceholder: "Link Instagram",
    googlePlaceholder: "Link recensione Google",
    save: "Salva",
    description:
      "Aggiungi link ai tuoi social media per aumentare la portata del tuo ristorante.",
    updatedToastTitle: "Link social media aggiornati",
    updatedToastDescription:
      "I tuoi link social media sono stati aggiornati con successo",
  },
  toastCommon: {
    errorTitle: "Errore",
    errorDescription: "Qualcosa è andato storto",
  },
  menuPrintCreator: {
    title: "Creatore Carta Codice QR",
    socialMediaLabel: "Social Media",
    socialMediaDescription:
      "Aggiungi i tuoi account social media al tuo menu per aumentare i tuoi follower.",
    instagramHandlePlaceholder: "Handle Instagram",
    facebookHandlePlaceholder: "Handle Facebook",
    wifiPasswordLabel: "Password Wi-Fi",
    wifiPasswordDescription:
      "Se hai una password Wi-Fi, aggiungila al tuo menu per facilitare la connessione ai tuoi clienti.",
    wifiPasswordPlaceholder: "La tua password Wi-Fi",
    restaurantNameLabel: "Aggiungi nome ristorante",
    qrCodeEnabledLabel: "Includi logo nel codice QR",
  },
  billing: {
    heading: "Fatturazione",
    description:
      "Gestisci le tue informazioni di fatturazione e il piano di abbonamento.",
    cancel: "Annulla",
    areYouSureYouWantToCancelSubscription:
      "Sei sicuro di voler annullare il tuo abbonamento?",
    sadToSeeYouGo:
      "Ci dispiace vederti andare :(, se hai feedback che può aiutarci a migliorare, scrivici a: support@restoriaqr.com",
    continue: "Continua",
    plan: "Piano",
    trialDaysRemaining: "Prova di {{days}} giorni",
    currentPeriod: "Periodo Attuale",
    nextBillingDate: "Prossima Data di Fatturazione",
    startedAt: "Membro Dal",
    viewPlans: "Vedi Piani",
    scheduleCancellation: "Programma Cancellazione",
    confirmCancellation: "Conferma Cancellazione",
    scheduling: "Programmazione...",
    cancellationNote:
      "Il tuo abbonamento rimarrà attivo fino alla fine del periodo di fatturazione corrente.",
    cancellationScheduled: "Cancellazione Programmata",
    cancellationScheduledTitle: "Cancellazione Programmata",
    cancellationScheduledMessage:
      "Il tuo abbonamento è programmato per essere cancellato il {{date}}",
    subscriptionPlan: "Piano abbonamento",
    subscriptionDescription:
      "Menu online e codice QR per i tuoi clienti da scansionare.",
    youAreCurrentlyOn: {
      firstPart: "Il tuo piano: ",
      premium: "premium",
      free: "gratuito",
    },
    customerPortal: {
      goTo: "Vai al tuo portale clienti per gestire il tuo abbonamento.",
      description:
        "Visualizza la cronologia pagamenti, scarica fatture e gestisci abbonamenti e metodi di pagamento.",
      title: "Portale clienti",
    },
  },
  contactUsCard: {
    title: `Forniscici il tuo menu attuale, e ci occuperemo di tutto—dal design e integrazione alla configurazione.`,
    subtitle:
      "Il nostro team è pronto ad aiutarti. Affidati al nostro servizio di creazione Menu QR; faremo tutto per te, creando l'esperienza menu definitiva con integrazione QR senza soluzione di continuità e aggiornamenti in tempo reale.",
    contactUs: "Contattaci:",
  },
  affiliates: {
    title: "Affiliati",
    description: "Gestisci il tuo sistema di affiliazione",
    comingSoon: "Presto disponibile!",
  },
  transactions: {
    heading: "Transazioni",
    description: "Visualizza la cronologia pagamenti e le fatture.",
    paymentHistory: "Cronologia Pagamenti",
    historyDescription: "Tutti i tuoi pagamenti e fatture da Paddle.",
    date: "Data",
    invoice: "Fattura",
    product: "Prodotto",
    status: "Stato",
    amount: "Importo",
    noTransactions: "Nessuna transazione ancora",
    noTransactionsDescription:
      "La tua cronologia pagamenti apparirà qui dopo il primo acquisto.",
  },
  notifications: {
    menuNotFound: "Menu non trovato",
    subscriptionCancelled: "Abbonamento annullato",
    subscriptionCancelledDescription:
      "Sentiti libero di darci feedback su come possiamo migliorare! support@restoriaqr.com",
    somethingWentWrong: "Qualcosa è andato storto.",
    tryAgainLater: "Riprova più tardi.",
    dishSaved: "Piatto salvato con successo",
    dishSavedDescription: "Il tuo piatto è stato aggiornato",
  },
  footer: {
    description:
      "Crea bellissimi menu digitali e codici QR per il tuo ristorante. Il modo moderno per presentare le tue offerte.",
    product: "Prodotto",
    aboutUs: "Chi siamo",
    whatWeDo: "Cosa facciamo",
    contactUs: "Contattaci",
    followUs: "Seguici",
    legal: "Legale",
    privacyPolicy: "Informativa sulla privacy",
    termsAndConditions: "Termini e condizioni",
    refundPolicy: "Politica di rimborso",
    discordCommunity: "Comunità Discord",
    twitterPage: "Pagina Twitter",
    ventures: "Miłosz Jankiewicz ventures.",
    allRightsReserved: "© {{year}} Restoria QR. Tutti i diritti riservati.",
  },
  paymentSuccess: {
    title: "Pagamento riuscito",
    message: "Successo! Il tuo pagamento è completo e sei pronto.",
    goToDashboard: "Vai alla dashboard",
    poweredBy: "Powered by",
  },
  restaurantProfile: {
    allCategories: "Tutte le Categorie",
    noDishes: "Nessun piatto disponibile in questa categoria.",
    welcomeMessage:
      "Benvenuto nel nostro ristorante! Scopri il nostro delizioso menu.",
  },
  dishDetails: {
    close: "Chiudi",
    nutritionalInfo: "Informazioni nutrizionali",
    calories: "Calorie",
    protein: "Proteine",
    carbs: "Carboidrati",
    fat: "Grassi",
    weight: "Peso",
    ingredients: "Ingredienti",
    noAdditionalInfo: "Nessuna informazione aggiuntiva disponibile",
  },
  legal: {
    general: {
      lastUpdated: "Ultimo aggiornamento: 4 febbraio 2026",
      contactPhone: "Telefono di contatto",
    },
    privacy: {
      title: "Informativa sulla Privacy",
      intro: {
        title: "1. Introduzione",
        content:
          "Benvenuto su Restoria QR. Ci impegniamo a proteggere le tue informazioni personali.",
      },
      sections: {
        infoCollect: {
          title: "2. Informazioni che Raccogliamo",
          content:
            "Raccogliamo le informazioni che ci fornisci direttamente...",
        },
        howUse: {
          title: "3. Come Utilizziamo le Tue Informazioni",
          content:
            "Utilizziamo le tue informazioni per fornire e migliorare i nostri servizi...",
        },
        payment: {
          title: "4. Elaborazione Pagamenti",
          content:
            "Tutte le transazioni di pagamento sono elaborate da Paddle.com Market Limited...",
        },
        dataSharing: {
          title: "5. Condivisione dei Dati",
          content:
            "Possiamo condividere le tue informazioni con fornitori di servizi...",
        },
        retention: {
          title: "6. Conservazione dei Dati",
          content:
            "Conserviamo le tue informazioni personali per il tempo necessario...",
        },
        rights: {
          title: "7. I Tuoi Diritti (GDPR)",
          content:
            "Se sei residente nello Spazio Economico Europeo, hai diritti specifici...",
        },
        contact: {
          title: "13. Contattaci",
          content:
            "Se hai domande su questa Informativa sulla Privacy, contattaci.",
        },
      },
    },
    terms: {
      title: "Termini e Condizioni",
      intro: {
        title: "1. Accettazione dei Termini",
        content:
          "Accedendo o utilizzando Restoria QR, accetti di essere vincolato da questi Termini...",
      },
      sections: {
        desc: {
          title: "2. Descrizione del Servizio",
          content:
            "Restoria QR fornisce un sistema di gestione menu digitale...",
        },
        account: {
          title: "3. Registrazione Account",
          content:
            "Per utilizzare il Servizio, devi fornire informazioni accurate.",
        },
        payment: {
          title: "4. Abbonamento e Pagamenti",
          content:
            "Tutti i pagamenti sono elaborati da Paddle.com Market Limited.",
        },
        cancel: {
          title: "5. Cancellazione e Rimborsi",
          content: "Puoi cancellare il tuo abbonamento in qualsiasi momento.",
        },
        content: {
          title: "6. Contenuto Utente",
          content: "Mantieni tutti i diritti sui contenuti che carichi.",
        },
        termination: {
          title: "10. Risoluzione",
          content:
            "Possiamo sospendere il tuo account immediatamente se violi questi Termini.",
        },
      },
    },
    refund: {
      title: "Politica di Rimborso",
      intro: {
        title: "1. Panoramica",
        content:
          "In Restoria QR, vogliamo che tu sia completamente soddisfatto. Tutti i pagamenti sono elaborati da Paddle.",
      },
      sections: {
        trial: {
          title: "2. Periodo di Prova Gratuito",
          content:
            "Offriamo una prova gratuita di 7 giorni per il piano Starter.",
        },
        eligibility: {
          title: "3. Idoneità al Rimborso",
          content:
            "Offriamo una garanzia di rimborso di 14 giorni per i nuovi abbonati.",
        },
        request: {
          title: "4. Come Richiedere un Rimborso",
          content:
            "Contatta il nostro team di supporto a support@restoriaqr.com.",
        },
        processing: {
          title: "5. Elaborazione Rimborsi",
          content:
            "I rimborsi sono elaborati tramite Paddle entro 5-10 giorni lavorativi.",
        },
      },
    },
  },
};

export default messages;
