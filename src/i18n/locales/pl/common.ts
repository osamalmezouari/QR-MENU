const messages = {
  login: {
    title: "Zaloguj się",
    emailLabel: "Email",
    passwordLabel: "Hasło",
    submitButton: "Zaloguj się",
    forgotPasswordButton: "Zapomniałeś hasła?",
    registerButton: "Zarejestruj się",
  },
  register: {
    title: "Zarejestruj się",
    submitButton: "Zarejestruj się",
    loginButton: "Zaloguj się",
    checkYourEmailForConfirmation:
      "Sprawdź swoją skrzynkę email, aby potwierdzić adres email",
  },
  resetPassword: {
    title: "Zresetuj Hasło",
    emailLabel: "Email",
    resetButton: "Resetuj",
    checkYourEmailToReset: "Wysłaliśmy Ci email",
    checkYourEmail: "Sprawdź swoją skrzynkę email aby kontynuować.",
    passwordChangedSuccesfully: "Hasło zostało zmienione pomyślnie!",
  },
  commonValidation: {
    required: "To pole jest wymagane",
    email: "To pole musi być poprawnym adresem email",
    passwordConfirm: "Hasła muszą być takie same",
  },
  common: {
    emailLabel: "E-Mail",
    passwordLabel: "Hasło",
    passwordConfirmLabel: "Potwierdź hasło",
    backButton: "Powrót",
    noTranslation: "Brak tłumaczenia",
    passwordSpecialCharacterValidation: "Hasło musi zawierać znak specjalny",
    passwordLengthValidation: "Hasło musi mieć co najmniej 8 znaków",
    passwordUppercaseValidation: "Hasło musi zawierać wielką literę",
    passwordLowercaseValidation: "Hasło musi zawierać małą literę",
    passwordConfirmationValidation: "Hasła muszą się zgadzać",
    confirmYourEmail: "Potwierdź swój e-mail",
    cancel: "Anuluj",
    loading: "Ładowanie...",
    error: "Błąd",
    somethingWentWrong: "Coś poszło nie tak",
  },
  dashboard: {
    title: "Restauracje",
    headingText: "Twórz i zarządzaj swoimi restauracjami.",
    createMenu: "Stwórz restaurację",
    noMenusCreated: "Brak stworzonych restauracji",
    noMenusCreatedDescription: "Nie stworzyłeś jeszcze żadnej restauracji",
    restaurantsUsed: "restauracji",
    upgradePlan: "Ulepsz plan",
    subscribeToPlan: "Subskrybuj plan",
    limitReached:
      "Osiągnąłeś limit restauracji dla swojego planu. Ulepsz plan, aby tworzyć więcej.",
    noSubscription:
      "Potrzebujesz aktywnej subskrypcji, aby tworzyć restauracje. Wybierz plan.",
  },
  menuCard: {
    published: "Opublikowane",
    notPublished: "Nieopublikowane",
  },
  dashboardSidenav: {
    menus: "Restauracje",
    billing: "Płatności",
    transactions: "Transakcje",
    affiliates: "Partnerzy",
    settings: "Ustawienia",
  },
  settingsPage: {
    headerDescription: "Zarządzaj ustawieniami swojego konta",
  },
  settings: {
    password: {
      title: "Hasło",
      description: "Zaktualizuj hasło do swojego konta",
    },
    deleteAccount: {
      title: "Strefa Niebezpieczeństwa",
      description: "Trwale usuń swoje konto i wszystkie dane",
      button: "Usuń Konto",
      confirmTitle: "Usunąć Twoje Konto?",
      confirmDescription:
        "Ta akcja zaplanuje usunięcie Twojego konta za 90 dni. Po tym okresie wszystkie Twoje dane, w tym:",
      dataMenus: "Wszystkie menu restauracji",
      dataDishes: "Wszystkie dania i kategorie",
      dataImages: "Wszystkie przesłane obrazy (z chmury)",
      dataSettings: "Ustawienia konta i preferencje",
      confirmWarning:
        "Tej akcji nie można cofnąć po upływie 90-dniowego okresu.",
      confirmButton: "Tak, Zaplanuj Usunięcie",
      scheduledTitle: "Usunięcie Konta Zaplanowane",
      scheduledDescription:
        "Twoje konto zostanie usunięte {{date}}. Możesz to anulować w dowolnym momencie przed tą datą.",
      pendingTitle: "Usunięcie Konta Zaplanowane",
      pendingDescription:
        "Twoje konto jest zaplanowane do usunięcia {{date}}. Po tej dacie wszystkie Twoje dane zostaną trwale usunięte.",
      cancelButton: "Anuluj Usunięcie Konta",
      cancelConfirmTitle: "Anulować Usunięcie Konta?",
      cancelConfirmDescription:
        "Czy na pewno chcesz anulować usunięcie swojego konta? Twoje konto pozostanie aktywne, a wszystkie dane zostaną zachowane.",
      confirmCancelButton: "Tak, Zachowaj Moje Konto",
      cancelledTitle: "Usunięcie Anulowane",
      cancelledDescription:
        "Usunięcie Twojego konta zostało anulowane. Twoje konto jest teraz aktywne.",
      confirmInputLabel: 'Wpisz "{{confirmationText}}" aby potwierdzić',
      confirmInputPlaceholder: "Wpisz tekst potwierdzający tutaj",
      confirmationText: "USUŃ MOJE KONTO",
      confirmationMismatch:
        "Tekst nie pasuje. Wpisz dokładnie: {{confirmationText}}",
    },
  },
  createMenu: {
    header: "Stwórz",
    title: "Stwórz swoją Restauracje",
  },
  editMenu: {
    header: "Edytuj",
    title: "Edytuj dane swojej Restauracji",
  },
  menuOperations: {
    editMenu: "Edytuj menu",
    deleteMenu: "Usuń menu",
    areYouSureYouWantToDeleteThisMenu: "Czy na pewno chcesz usunąć to menu?",
    itCannotBeUndone: "Tej operacji nie można cofnąć",
    cancel: "Anuluj",
    delete: "Usuń",
    open: "Open",
    menuDeleted: "Menu usunięte",
    menuDeletedDescription: "Menu zostało usunięte pomyślnie",
  },
  addCategoryButton: {
    addCategory: "Dodaj kategorię",
    editCategory: "Edytuj kategorię",
    edit: "Edytuj",
  },
  addDishButton: {
    addDish: "Dodaj danie",
    editDish: "Edytuj danie",
    edit: "Edytuj",
  },
  categoryForm: {
    save: "Zapisz",
    isVisible: "Widoczna na menu",
  },
  deleteDishButton: {
    delete: "Usuń",
    deleteDish: "Usuń danie",
    areYouSureYouWantToDeleteThisDish: "Czy na pewno chcesz usunąć to danie",
    cancel: "Anuluj",
  },
  deleteVariantButton: {
    delete: "Usuń",
    deleteVariant: "Usuń wariant",
    areYouSureYouWantToDeleteThisVariant:
      "Czy na pewno chcesz usunąć ten wariant?",
    cancel: "Anuluj",
  },
  dishForm: {
    descriptionPlaceholder: "Pierogi Ruskie z cebulką smażone na bekonie. ",
    dishName: "Nazwa dania",
    dishDescription: "Opis dania",
    priceInPLN: "Cena",
    dishPhoto: "Zdjęcie dania",
    categoryLabel: "Kategoria",
    macronutrientsButton: "Makroskładniki",
    calories: "Kalorie",
    protein: "Białko (g)",
    carbs: "Węglowodany (g)",
    fat: "Tłuszcze (g)",
    weight: "Waga (g)",
    ingredientsLabel: "Składniki",
    ingredientsPlaceholder: "Wpisz, aby dodać składniki...",
    addIngredient: "Dodaj",
    macronutrientsDescription: `Pola opcjonalne. Wypełnij je, jeśli chcesz, aby dane o kaloriach i makroskładnikach były widoczne dla klientów.`,
    isVisible: "Widoczne na menu",
  },
  menuForm: {
    save: "Zapisz",
    menuLogoImage: "Logo restauracji",
    backgroundImage: "Zdjęcie tła",
    nameOfRestaurant: "Nazwa restauracji",
    city: "Miasto",
    streetAndNumber: "Ulica i numer Budynku",
    phoneNumber: "Numer telefonu",
    currencySymbol: "Symbol waluty",
  },
  userAccountNav: {
    dashboard: "Panel Główny",
    settings: "Ustawienia",
    billing: "Płatności",
    logout: "Wyloguj się",
  },
  navbar: {
    login: "Zaloguj się",
    home: "Strona główna",
    dashboard: "Panel Główny",
    features: "Funkcje",
    pricing: "Cennik",
    faqs: "FAQ",
    contact: "Kontakt",
  },
  menuCreator: {
    changeLanguage: "Zmień język",
    noDishes: "Brak dań",
    noDishesDescription:
      "Nie stworzyłeś jeszcze żadnych dań dla tej kategorii.",
    AddDishesToCategory: "Dodaj dania do kategorii",
    noCategory: "Brak kategorii",
    dishesList: "Lista dań",
    categoryNotTranslated: "Kategoria nie jest przetłumaczona",
    dishNotTranslated:
      "Danie nie przetłumaczone. Przetłumacz je przed ukończeniem menu.",
    variantsNotTranslated: "Jeden z wariantów nie jest przetłumaczony.",
    variantNotTranslated: "Wariant nie jest przetłumaczony.",
    variants: "Warianty",
  },
  menuPdfGenerator: {
    menu: "MENU",
    generatePDFToPrint: "Generuj PDF do wydruku",
  },
  languageSelector: {
    saved: "Zapisano",
    changesSaved: "Zmiany zostały zapisane",
    save: "Zapisz",
  },
  sidebar: {
    menu: "Menu",
    restaurant: "Restauracja",
    QRMenu: "QR Menu",
    edit: "Edytuj",
    restaurantMenu: "Menu Restauracji",
    overview: "Przegląd",
    menuEditor: "Edytor Menu",
    settings: "Ustawienia",
    backToDashboard: "Powrót do panelu",
  },
  restaurantDashboard: {
    menuNotFound: "Nie znaleziono menu",
    restaurant: "Restauracja",
    publish: "Aktywuj",
    unpublish: "Dezaktywuj",
    manageMenu: "Zarządzaj kartą menu",
    settings: "Ustawienia",
    availableLanguages: "Dostępne języki menu:",
    yourQRCode: "Twój kod QR",
    menuPreview: "Podgląd menu",
    menuPublished: "Opublikowana",
    menuNotPublished: "Nie opublikowana",
    defaultLanguage: "Domyślny język menu",
    upgradeAccount: "Zasubskrybuj aby aktywować menu",
    menuUnpublishedNotification: "Menu zostało dezaktywowane",
    menuUnpublishedNotificationDescription:
      "Twoje menu zostało dezaktywowane. Użytownicy nie będą mogli zobaczyć Twojego menu dopóki nie zostanie ponownie opublikowane.",
    menuPublishedNotification: "Menu zostało opublikowane",
    menuPublishedNotificationDescription:
      "Twoje menu zostało opublikowane. Użytkownicy będą mogli zobaczyć Twoje menu.",
    // New keys
    viewQRCode: "Zobacz kod QR",
    scanQRCode: "Zeskanuj ten kod QR, aby zobaczyć menu",
    linkCopied: "Link skopiowany!",
    linkCopiedDesc: "URL menu skopiowany do schowka",
    copyLink: "Kopiuj link",
    qrDownloaded: "QR pobrany!",
    qrDownloadedDesc: "Kod QR zapisany jako PNG",
    downloadQR: "Pobierz kod QR",
    viewLiveMenu: "Zobacz swoje menu na żywo",
    editDishes: "Edytuj dania i kategorie",
  },
  languageToggle: {
    toggleLanguage: "Zmień język",
  },
  imageUploadInput: {
    restore: "Przywróć",
  },
  cropImageModal: {
    adjustImage: "Dopasuj zdjęcie",
    close: "Zamknij",
  },
  colorModeToggle: {
    toggleTheme: "Zmień motyw",
    light: "Jasny",
    dark: "Ciemny",
    system: "Systemowy",
  },
  landingPage: {
    backgroundAlt: "Obraz tła strony głównej",
    section1: {
      header: "Innowacyjne Menu Online",
      headerHighlight: "Menu",
      headerSuffix: "dla Twojej Restauracji",
      description:
        "Stwórz i dostosuj menu online oraz uzyskaj własne kody QR, aby zapewnić klientom wygodę i szybkie zamawianie",
      getStarted: "Zacznij teraz",
      learnMore: "Dowiedz się więcej",
      featuredOn: "Polecane na",
      productHunt: "Product Hunt",
      heroImageAlt: "Główny obraz",
      credit: "Stworzone przez",
    },
    section2: {
      showcaseAlt: "Zdjęcie prezentacji",
      featuresTitle: "Nasze Potężne Funkcje...",
      restaurantSuccess: "Sukces Twojej Restauracji!",
      discoverWhy:
        "Odkryj, dlaczego nasz projekt jest idealnym rozwiązaniem dla Twojej restauracji",
      createCustomize: "Twórz i dostosuj",
      onlineMenus: "menu online",
      onlineMenusDescription:
        "Stwórz atrakcyjne menu online w kilku prostych krokach. Dostosuj je do swojego stylu i sezonowych zmian w menu, bez potrzeby posiadania wiedzy technicznej.",
      generateQR: "Generuj",
      qrCodes: "kody QR",
      streamlinedOrders: "dla usprawnionych zamówień",
      qrCodesDescription:
        "Generuj unikalne kody QR, które pozwalają Twoim klientom skanować menu i składać bezdotykowe zamówienia. Przyspiesza to obsługę i zwiększa bezpieczeństwo.",
      easyMenu: "Łatwe zarządzanie menu",
      priceManagement: "i cenami",
      menuPriceManagementDescription:
        "Kontroluj swoje menu i ceny z dowolnego miejsca. Aktualizuj je w czasie rzeczywistym, reagując na zmiany rynkowe i sezonowe.",
      manageOnlineOrders: "Zarządzaj zamówieniami online",
      manageOnlineOrdersDescription:
        "Zbierając dane o zamówieniach i preferencjach klientów, możesz dostosować menu, oferty promocyjne i usługi do ich potrzeb, co prowadzi do lojalności i zwiększenia zysków.",
      enhanceCustomerService: "Ulepsz obsługę klienta",
      enhanceCustomerServiceDescription:
        "Popraw jakość obsługi dzięki łatwiejszemu i bardziej intuicyjnemu menu online. Twoi klienci uzyskują szybszy i bardziej spersonalizowany dostęp do dań.",
      showcaseMobileAlt: "Mobilne zdjęcie prezentacji",
    },
    section3: {
      pricingTitle: "Plany cenowe",
      planPro: "Plan Pro",
      oneMonthFree: "(1 miesiąc darmowego okresu próbnego)",
      enterprise: "Enterprise",
      contactUs: "(Skontaktuj się z nami)",
    },
    pricing: {
      toggle: {
        monthly: "Miesięcznie",
        annually: "Rocznie",
      },
      standard: {
        name: "Standardowy",
        description:
          "Innowacje w Twoim doświadczeniu restauracyjnym z menu online.",
        feature1: "Stwórz menu dla Twojej restauracji",
        feature2: "Pokazuj makroskładniki, alergeny i więcej",
        feature3: "Tłumaczenia menu",
      },
      enterprise: {
        name: "Enterprise",
        price: "Contact Us",
        yearlyPrice: "Contact Us",
        description:
          "Zarządzaj wszystkimi swoimi restauracjami z jednego miejsca.",
        feature1: "Własna domena",
        feature2: "Spersonalizowany branding",
        feature3: "Wsparcie 24/7",
        extraBenefits: "Wszystko w darmowym planie, plus",
      },
    },
    // Nowa zawartość strony głównej
    hero: {
      title: "Nowoczesne Menu QR",
      titleHighlight: "dla Restauracji",
      subtitle:
        "Wsparcie wielojęzyczne. Zero kosztów druku. Natychmiastowe aktualizacje. Stwórz menu, które klienci skanują, czytają w swoim języku i kochają.",
      saveMoney: "Oszczędzaj Pieniądze",
      noPrintingCosts: "Koniec z kosztami druku",
      updateInstantly: "Aktualizuj Natychmiast",
      changePricesSeconds: "Zmieniaj ceny i pozycje w sekundach",
      excellentOn: "Doskonałe na",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Zacznij w 4 Prostych Krokach",
      step1: "Dodaj Swoją Restaurację",
      step2: "Zbuduj Swoje Menu",
      step3: "Wydrukuj Kod QR",
      step4: "Klienci Skanują i Zamawiają",
    },
    features: {
      tagline: "Dlaczego Restoria QR",
      title: "Oszczędzaj Czas, Oszczędzaj Pieniądze,",
      titleHighlight: "Docieraj do Wszystkich",
      subtitle:
        "Trzy potężne funkcje, które pomagają restauracjom rozwijać się mądrzej.",
      multiLanguage: {
        title: "Wielojęzyczne",
        titleSuffix: "Menu",
        description:
          "Oferuj swoje menu w 10 językach: arabskim, angielskim, francuskim, hiszpańskim, niemieckim, włoskim, portugalskim, polskim, holenderskim i greckim. Turyści i miejscowi mogą czytać Twoje menu w swoim własnym języku.",
      },
      zeroPrinting: {
        title: "Zero",
        titleSuffix: "Kosztów Druku",
        description:
          "Przestań drukować menu za każdym razem, gdy zmieniają się ceny. Zaktualizuj swoje cyfrowe menu raz, a każdy klient natychmiast zobaczy najnowszą wersję.",
      },
      instantUpdates: {
        title: "Natychmiastowe",
        titleSuffix: "Aktualizacje Menu",
        description:
          "Zmień danie, zaktualizuj cenę lub dodaj zdjęcie — zajmie to kilka sekund. Klienci skanujący Twój kod QR zawsze widzą najświeższe menu.",
      },
    },
    showcase: {
      tagline: "Dla Właścicieli i Klientów",
      title: "Inteligentne Zarządzanie Restauracją",
      description:
        "Aktualizuj menu natychmiast i oszczędzaj na druku, zapewniając klientom bezproblemowe cyfrowe doświadczenie. Bez pobierania aplikacji — wystarczy zeskanować.",
      feature1: "Aktualizuj ceny i pozycje natychmiast",
      feature2: "Wyeliminuj koszty druku na zawsze",
      feature3: "10 Języków",
      feature4: "Bez Aplikacji - Działa na każdym telefonie",
    },
    newPricing: {
      tagline: "Plany Cenowe",
      title: "Proste, Przejrzyste",
      titleHighlight: "Ceny",
      subtitle:
        "Wybierz plan, który pasuje do Twojej restauracji. Wszystkie plany obejmują roczne rozliczenie bez ukrytych opłat.",
      discount: "-30%",
      mostPopular: "Najpopularniejszy",
      paymentNote:
        "Płatność przelewem bankowym. Uzyskaj natychmiastowy dostęp do konta z elastycznymi 24-godzinnymi warunkami płatności.",
      monthly: "Miesięcznie",
      yearly: "Rocznie",
      perMonth: "/mies.",
      savePercent: "Oszczędź 29%",
      tax: "cena netto",
      starter: {
        name: "Starter",
        subtitle: "1 Restauracja",
        originalPrice: "396 zł",
        price: "276 zł",
        monthlyPrice: "33 zł",
        period: "/rok",
        description: "Idealny dla restauracji jednolokalowych",
        feature1: "Zarządzaj 1 restauracją",
        feature2: "Cyfrowe menu QR z natychmiastowymi aktualizacjami",
        feature3: "Wsparcie wielojęzyczne (10 języków)",
        feature4: "Kategorie menu i warianty dań",
        feature5: "Informacje żywieniowe i tagi dietetyczne",
        feature6: "Generuj kody QR i unikalny URL menu",
        feature7: "Publikuj/cofnij publikację menu w dowolnym momencie",
        buttonText: "7 Dni Bezpłatnej Próby",
        buttonTextMonthly: "7 Dni Bezpłatnej Próby",
      },
      pro: {
        name: "Pro",
        subtitle: "Do 3 Restauracji",
        originalPrice: "1084 zł",
        price: "760 zł",
        monthlyPrice: "90 zł",
        period: "/rok",
        description: "Najlepszy dla rozwijających się grup restauracyjnych",
        feature1: "Zarządzaj do 3 restauracji",
        feature2: "Wszystkie funkcje Starter dla każdej restauracji",
        feature3: "Panel wielorestauracyjny",
        feature4: "Spersonalizowane wsparcie onboardingowe",
        feature5: "Wielojęzyczne menu dla każdej restauracji",
        feature6: "Generowanie kodu QR dla każdej lokalizacji",
        feature7: "Priorytetowa obsługa klienta",
        buttonText: "Wybierz Pro",
      },
      business: {
        name: "Business",
        subtitle: "Więcej niż 3 Restauracje",
        price: "Indywidualnie",
        period: "/rok",
        description: "Idealny dla franczyz i dużych grup",
        feature1: "Zarządzaj 3+ restauracjami",
        feature2: "Wszystkie funkcje Pro",
        feature3: "Elastyczne ceny per restauracja",
        feature4: "Niestandardowy onboarding i priorytetowe wsparcie",
        feature5: "Wielojęzyczne menu dla wszystkich lokalizacji",
        feature6: "Dedykowany opiekun konta",
        feature7: "Idealny dla franczyz",
        buttonText: "Skontaktuj się",
      },
    },
    faqs: {
      tagline: "Masz Pytania?",
      title: "Często Zadawane",
      titleHighlight: "Pytania",
      subtitle: "Wszystko, co musisz wiedzieć o Restoria QR i cyfrowych menu",
      q1: {
        question: "Jak Restoria QR oszczędza mi pieniądze?",
        answer:
          "Z Restoria QR nigdy więcej nie musisz drukować menu. Za każdym razem, gdy zmieniasz cenę, dodajesz danie lub aktualizujesz ofertę, Twoje cyfrowe menu aktualizuje się natychmiast — bez dodatkowych kosztów. Wydrukuj raz (tylko kod QR) i gotowe na zawsze.",
      },
      q2: {
        question: "Jakie języki obsługuje Restoria QR?",
        answer:
          "Restoria QR obsługuje 10 języków: arabski, angielski, francuski, hiszpański, niemiecki, włoski, portugalski, polski, holenderski i grecki. Twoi klienci po prostu dotykają, aby przełączyć język — idealne dla obszarów turystycznych.",
      },
      q3: {
        question: "Jak szybko mogę zaktualizować menu?",
        answer:
          "Natychmiast. Zmień cenę, oznacz pozycję jako niedostępną lub dodaj nowe danie — zajmie to tylko kilka sekund. Jak tylko zapiszesz, każdy klient skanujący Twój kod QR natychmiast zobaczy zaktualizowane menu.",
      },
      q4: {
        question: "Czy moi klienci muszą pobierać aplikację?",
        answer:
          "Nie. Klienci po prostu skanują Twój kod QR aparatem telefonu, a menu otwiera się bezpośrednio w przeglądarce. Bez pobierania, bez rejestracji — po prostu natychmiastowe, płynne doświadczenie.",
      },
      q5: {
        question: "Czy jest darmowy plan, od którego mogę zacząć?",
        answer:
          "Tak! Nasz darmowy plan Starter pozwala stworzyć podstawowe menu z maksymalnie 10 pozycjami i jednym kodem QR. To idealny sposób, aby wypróbować Restoria QR przed uaktualnieniem, aby odblokować więcej funkcji.",
      },
      q6: {
        question: "Czy mogę dodać zdjęcia do pozycji menu?",
        answer:
          "Absolutnie. Prześlij zdjęcia dla dowolnej pozycji menu, aby Twoje dania wyglądały apetycznie. Wysokiej jakości zdjęcia pomagają klientom szybciej się zdecydować i mogą zwiększyć zamówienia.",
      },
    },
    cta: {
      title: "Zdigitalizujemy Twoje Menu Za Ciebie",
      subtitle:
        "Masz papierowe menu lub książkę z menu? Wyślij je do nas mailem, a nasz zespół przekształci je w piękne cyfrowe menu — gotowe na kody QR i natychmiastowe aktualizacje.",
      contactUs: "Skontaktuj się z nami",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Zapisano",
    changeSavedDescription: "Zmiany zostały zapisane",
    save: "Zapisz",
  },
  notFound: {
    title: "Strona nie znaleziona",
    goBack: "Wróć do strony głównej",
  },
  errorPage: {
    title: "Wystąił błąd",
    description:
      "Przepraszamy! Jeśli problem będzie się potwarzał skontaktuj się z nami na maila:",
    tryAgain: "Spróbuj ponownie",
    goBack: "Wróć do strony głównej",
  },
  tags: {
    keto: "Keto",
    vegan: "Wegańskie",
    vegetarian: "Wegetariańskie",
    glutenFree: "Bezglutenowe",
    lactoseFree: "Bezlaktozowe",
    lowCarb: "Niskowęglowodanowe",
    highProtein: "Wysokobiałkowe",
    lowFat: "Niskotłuszczowe",
    highFiber: "Wysokobłonnikowe",
    sugarFree: "Bezcukrowe",
    organic: "Organiczne",
  },
  dishVariantForm: {
    variantName: "Nazwa wariantu",
    variantDescription: "Opis wariantu",
    priceInPLN: "Cena",
    variantNamePlaceholder: "W zestawie",
    variantDescriptionPlaceholder: "W zestawie frytki i napój.",
  },
  addDishVariantButton: {
    edit: "Edytuj",
    addVariant: "Dodaj wariant",
    editVariant: "Edytuj wariant",
  },
  globalMetadata: {
    title: "Menu Online dla Twojej Restauracji",
    description:
      "Twórz i dostosuj menu internetowe oraz uzyskuj własne kody QR, aby zapewnić klientom wygodę i szybkość zamawiania.",
    keywords:
      "menu, restauracja, online, qr, zamówienia, restauracyjne, restauracje, jedzenie, restauracja, restauracje",
    category: "Restauracja",
    openGraph: {
      title: "Menu Online dla Twojej Restauracji",
      description:
        "Twórz i dostosuj menu internetowe oraz uzyskuj własne kody QR, aby zapewnić klientom wygodę i szybkość zamawiania.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - stwórz swoje menu online",
      locale: "pl_PL",
    },
    twitter: {
      title: "Menu Online dla Twojej Restauracji",
      description:
        "Twórz i dostosuj menu internetowe oraz uzyskuj własne kody QR, aby zapewnić klientom wygodę i szybkość zamawiania.",
    },
  },
  googleReviewGuideModal: {
    title: "Jak dodać recenzję na Google?",
    step: "Krok {{step}}",
    description:
      "Utwórz link do recenzji Google dla swojej restauracji i dodaj go do swojego menu. Dzięki temu Twoi klienci będą mogli zostawić recenzję Twojej restauracji w Google.",
    googleMaps: {
      name: "Google Maps",
      step1: " Znajdź swoją restaurację na Google",
      step2: "Kliknij przycisk 'Dodaj opinię'",
      step3:
        " Kopiuj link do swojej recenzji z paska adresu i wklej go w polu poniżej. Gotowe!",
    },
    googleDashboard: {
      name: "Panel Google Moja Firma",
      step1: "Przejdź do panelu Google Moja Firma",
      step2:
        "Jeśli masz wiele lokalizacji, wybierz lokalizację, do której chcesz dodać link do recenzji.",
      step3: "Kliknij 'Strona główna' w menu po lewej stronie",
      step4: "Kliknij 'Uzyskaj więcej opinii'",
      step5: "W okienku które nam się pojawi znajdziemy nasz link. ",
      step6: "Teraz wystarczy go skopiować i gotowe.",
    },
    ready: "Gotowe!",
  },
  socialMediaForm: {
    title: "Media społecznościowe",
    facebookPlaceholder: "Link do Facebooka",
    instagramPlaceholder: "Link do Instagrama",
    googlePlaceholder: "Link do recenzji Google",
    save: "Zapisz",
    description:
      "Dodaj linki do swoich mediów społecznościowych, aby zwiększyć zasięg swojej restauracji.",
    updatedToastTitle: "Zaktualizowano",
    updatedToastDescription: "Linki do mediów społecznościowych zaktualizowane",
  },
  toastCommon: {
    errorTitle: "Błąd",
    errorDescription: "Coś poszło nie tak. Spróbuj ponownie później.",
  },
  menuPrintCreator: {
    title: "Kreator wydruku",
    socialMediaLabel: "Media społecznościowe",
    socialMediaDescription:
      "Dodaj linki do swoich mediów społecznościowych, aby zwiększyć zasięg swojej restauracji.",

    instagramHandlePlaceholder: "Nazwa Instagrama",
    facebookHandlePlaceholder: "Nazwa na Facebooku",
    wifiPasswordLabel: "Hasło wifi",
    wifiPasswordDescription:
      "Dodaj hasło do wifi, aby ułatwić klientom połączenie się z siecią wifi Twojej restauracji.",
    wifiPasswordPlaceholder: "Hasło wifi",
    restaurantNameLabel: "Dodaj Nazwa restauracji",
    qrCodeEnabledLabel: "Dodaj logo do kodu QR",
  },
  billing: {
    heading: "Płatności",
    description: "Zarządzaj swoimi płatnościami",
    cancel: "Anuluj",
    areYouSureYouWantToCancelSubscription:
      "Czy na pewno chcesz anulować subskrypcję?",
    sadToSeeYouGo:
      "Smutek nas ogarnia, że odchodzisz :(, jeśli masz jakieś uwagi, które mogą pomóc nam w rozwoju, napisz do nas na adres: support@restoriaqr.com",
    continue: "Kontynuuj",
    plan: "Plan",
    trialDaysRemaining: "{{days}}-dniowy okres próbny",
    currentPeriod: "Obecny okres",
    nextBillingDate: "Następna płatność",
    startedAt: "Członek od",
    viewPlans: "Zobacz plany",
    scheduleCancellation: "Zaplanuj anulowanie",
    confirmCancellation: "Potwierdź anulowanie",
    scheduling: "Planowanie...",
    cancellationNote:
      "Twoja subskrypcja pozostanie aktywna do końca obecnego okresu rozliczeniowego.",
    cancellationScheduled: "Anulowanie zaplanowane",
    cancellationScheduledTitle: "Anulowanie zaplanowane",
    cancellationScheduledMessage:
      "Twoja subskrypcja zostanie anulowana dnia {{date}}",
    subscriptionPlan: "Plan subskrypcji",
    subscriptionDescription:
      "Online menu oraz kod QR do skanowania dla twoich klientów.",
    youAreCurrentlyOn: {
      firstPart: "Jesteś obecnie na planie ",
      premium: "premium",
      free: "darmowym",
    },

    customerPortal: {
      goTo: "Przejdź do portalu zarządzania płatnościami",
      description:
        "Zarządzaj swoimi płatnościami, zmieniaj plany subskrypcji i anuluj subskrypcję.",
      title: "Portal zarządzania płatnościami",
    },
  },
  contactUsCard: {
    title: `Dostarcz nam swoje aktualne menu, a my zajmiemy się wszystkim - od projektu i integracji po konfigurację.`,
    subtitle:
      "Nasz zespół jest gotowy, by Ci pomóc. Zaufaj naszej usłudze Tworzenia Menu QR; zrobimy wszystko za Ciebie, tworząc doskonałe doświadczenie z menu, z płynną integracją QR i aktualizacjami w czasie rzeczywistym.",
    contactUs: "Skontaktuj się z nami:",
  },
  affiliates: {
    title: "Partnerzy",
    description: "Zarządzaj systemem partnerskim",
    comingSoon: "Już wkrótce!",
  },
  transactions: {
    heading: "Transakcje",
    description: "Zobacz historię płatności i faktury.",
    paymentHistory: "Historia płatności",
    historyDescription: "Wszystkie Twoje płatności i faktury z Paddle.",
    date: "Data",
    invoice: "Faktura",
    product: "Produkt",
    status: "Status",
    amount: "Kwota",
    noTransactions: "Brak transakcji",
    noTransactionsDescription:
      "Historia płatności pojawi się tutaj po dokonaniu zakupu.",
  },
  notifications: {
    menuNotFound: "Nie znaleziono menu",
    subscriptionCancelled: "Subskrypcja anulowana",
    subscriptionCancelledDescription:
      "Daj nam znać, co moglibyśmy zrobić lepiej na adres: support@restoriaqr.com",
    somethingWentWrong: "Coś poszło nie tak. ",
    tryAgainLater: "Spróbuj ponownie później.",
    dishSaved: "Danie zostało zapisane pomyślnie",
    dishSavedDescription: "Twój posiłek został zaktualizowany",
  },
  footer: {
    description:
      "Twórz piękne cyfrowe menu i kody QR dla swojej restauracji. Nowoczesny sposób prezentowania oferty.",
    product: "Produkt",
    aboutUs: "O nas",
    whatWeDo: "Co robimy",
    contactUs: "Skontaktuj się z nami",
    followUs: "Obserwuj nas",
    legal: "Prawne",
    privacyPolicy: "Polityka prywatności",
    termsAndConditions: "Regulamin",
    refundPolicy: "Polityka zwrotów",
    discordCommunity: "Społeczność Discord",
    twitterPage: "Strona Twitter",
    ventures: "Miłosz Jankiewicz ventures.",
    allRightsReserved: "© {{year}} Restoria QR. Wszelkie prawa zastrzeżone.",
  },
  paymentSuccess: {
    title: "Płatność zakończona sukcesem",
    message:
      "Sukces! Twoja płatność została zakończona i wszystko jest gotowe.",
    goToDashboard: "Przejdź do panelu",
    poweredBy: "Zasilane przez",
  },
  restaurantProfile: {
    allCategories: "Wszystkie Kategorie",
    noDishes: "Brak dań w tej kategorii.",
    welcomeMessage:
      "Witamy w naszej restauracji! Zapraszamy do zapoznania się z naszym menu.",
  },
  dishDetails: {
    close: "Zamknij",
    nutritionalInfo: "Informacje żywieniowe",
    calories: "Kalorie",
    protein: "Białko",
    carbs: "Węglowodany",
    fat: "Tłuszcze",
    weight: "Waga",
    ingredients: "Składniki",
    noAdditionalInfo: "Brak dodatkowych informacji",
  },
  legal: {
    general: {
      lastUpdated: "Ostatnia aktualizacja: 4 lutego 2026",
      contactPhone: "Telefon kontaktowy",
    },
    privacy: {
      title: "Polityka Prywatności",
      intro: {
        title: "1. Wstęp",
        content:
          "Witamy w Restoria QR. Jesteśmy zobowiązani do ochrony Twoich danych osobowych.",
      },
      sections: {
        infoCollect: {
          title: "2. Gromadzone informacje",
          content: "Gromadzimy informacje, które podajesz nam bezpośrednio...",
        },
        howUse: {
          title: "3. Jak wykorzystujemy Twoje informacje",
          content:
            "Wykorzystujemy Twoje informacje w celu świadczenia i ulepszania naszych usług...",
        },
        payment: {
          title: "4. Przetwarzanie płatności",
          content:
            "Wszystkie transakcje płatnicze są przetwarzane przez Paddle.com Market Limited...",
        },
        dataSharing: {
          title: "5. Udostępnianie danych",
          content: "Możemy udostępniać Twoje informacje usługodawcom...",
        },
        retention: {
          title: "6. Przechowywanie danych",
          content:
            "Przechowujemy Twoje dane osobowe tak długo, jak jest to konieczne...",
        },
        rights: {
          title: "7. Twoje prawa (RODO)",
          content:
            "Jeśli jesteś mieszkańcem EOG, przysługują Ci określone prawa...",
        },
        contact: {
          title: "13. Kontakt",
          content:
            "Jeśli masz pytania dotyczące tej Polityki Prywatności, skontaktuj się z nami.",
        },
      },
    },
    terms: {
      title: "Regulamin",
      intro: {
        title: "1. Akceptacja Warunków",
        content:
          "Korzystając z Restoria QR, zgadzasz się na przestrzeganie niniejszego Regulaminu...",
      },
      sections: {
        desc: {
          title: "2. Opis Usługi",
          content: "Restoria QR zapewnia system zarządzania cyfrowym menu...",
        },
        account: {
          title: "3. Rejestracja Konta",
          content: "Aby korzystać z Usługi, musisz podać dokładne informacje.",
        },
        payment: {
          title: "4. Subskrypcja i Płatności",
          content:
            "Wszystkie płatności są przetwarzane przez Paddle.com Market Limited.",
        },
        cancel: {
          title: "5. Anulowanie i Zwroty",
          content: "Możesz anulować subskrypcję w dowolnym momencie.",
        },
        content: {
          title: "6. Treści Użytkownika",
          content: "Zachowujesz wszelkie prawa do przesyłanych treści.",
        },
        termination: {
          title: "10. Rozwiązanie Umowy",
          content:
            "Możemy natychmiast zawiesić Twoje konto w przypadku naruszenia Regulaminu.",
        },
      },
    },
    refund: {
      title: "Polityka Zwrotów",
      intro: {
        title: "1. Przegląd",
        content:
          "Chcemy, abyś był w pełni zadowolony z Restoria QR. Płatności przetwarza Paddle.",
      },
      sections: {
        trial: {
          title: "2. Okres Próbny",
          content: "Oferujemy 7-dniowy bezpłatny okres próbny.",
        },
        eligibility: {
          title: "3. Uprawnienia do Zwrotu",
          content:
            "Oferujemy 14-dniową gwarancję zwrotu pieniędzy dla nowych subskrybentów.",
        },
        request: {
          title: "4. Jak zażądać zwrotu",
          content: "Skontaktuj się z nami pod adresem support@restoriaqr.com.",
        },
        processing: {
          title: "5. Przetwarzanie Zwrotu",
          content:
            "Zwroty są przetwarzane przez Paddle w ciągu 5-10 dni roboczych.",
        },
      },
    },
  },
};

export default messages;
