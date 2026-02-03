import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Connexion",
    emailLabel: "Email",
    passwordLabel: "Mot de passe",
    submitButton: "Se connecter",
    forgotPasswordButton: "Mot de passe oublié ?",
    registerButton: "S'inscrire",
  },
  register: {
    title: "S'inscrire",
    submitButton: "S'inscrire",
    loginButton: "Se connecter",
    checkYourEmailForConfirmation: "Vérifiez votre email pour la confirmation",
  },
  resetPassword: {
    title: "Réinitialiser le mot de passe",
    emailLabel: "Email",
    resetButton: "Réinitialiser",
    checkYourEmailToReset:
      "Vérifiez votre email pour réinitialiser votre mot de passe",
    checkYourEmail: "Vérifiez votre email",
    passwordChangedSuccesfully: "Mot de passe modifié avec succès",
  },
  commonValidation: {
    required: "Ce champ est obligatoire",
    email: "Ce champ doit être une adresse email valide",
    passwordConfirm: "Les mots de passe doivent correspondre",
  },
  common: {
    emailLabel: "Email",
    passwordLabel: "Mot de passe",
    passwordConfirmLabel: "Confirmer le mot de passe",
    backButton: "Retour",
    noTranslation: "Pas de traduction",
    passwordSpecialCharacterValidation:
      "Le mot de passe doit contenir un caractère spécial",
    passwordLengthValidation:
      "Le mot de passe doit contenir au moins 8 caractères",
    passwordUppercaseValidation: "Le mot de passe doit contenir une majuscule",
    passwordLowercaseValidation: "Le mot de passe doit contenir une minuscule",
    passwordConfirmationValidation: "Les mots de passe doivent correspondre",
    confirmYourEmail: "Confirmez votre email",
  },
  dashboard: {
    title: "Restaurants",
    headingText: "Créez et gérez vos restaurants.",
    createMenu: "Créer un restaurant",
    noMenusCreated: "Aucun restaurant créé",
    noMenusCreatedDescription: "Vous n'avez pas encore créé de restaurants",
    restaurantsUsed: "restaurants",
    upgradePlan: "Mettre à niveau",
    subscribeToPlan: "S'abonner à un plan",
    limitReached:
      "Vous avez atteint la limite de restaurants de votre plan. Mettez à niveau pour en créer plus.",
    noSubscription:
      "Vous avez besoin d'un abonnement actif pour créer des restaurants. Veuillez vous abonner à un plan.",
  },
  menuCard: {
    published: "Publié",
    notPublished: "Non publié",
  },
  dashboardSidenav: {
    menus: "Restaurants",
    billing: "Facturation",
    transactions: "Transactions",
    affiliates: "Affiliés",
    settings: "Paramètres",
  },
  settingsPage: {
    headerDescription: "Gérez les paramètres de votre compte",
  },
  createMenu: {
    header: "Créer",
    title: "Créez votre restaurant",
  },
  editMenu: {
    header: "Modifier",
    title: "Modifiez votre restaurant",
  },
  menuOperations: {
    editMenu: "Modifier le menu",
    deleteMenu: "Supprimer le menu",
    areYouSureYouWantToDeleteThisMenu:
      "Êtes-vous sûr de vouloir supprimer ce menu ?",
    itCannotBeUndone: "Cette opération ne peut pas être annulée",
    cancel: "Annuler",
    delete: "Supprimer",
    open: "Ouvrir",
    menuDeleted: "Menu supprimé",
    menuDeletedDescription: "Votre menu a été supprimé avec succès",
  },
  addCategoryButton: {
    addCategory: "Ajouter une catégorie",
    editCategory: "Modifier la catégorie",
    edit: "Modifier",
  },
  addDishButton: {
    addDish: "Ajouter un plat",
    editDish: "Modifier le plat",
    edit: "Modifier",
  },
  categoryForm: {
    isVisible: "Visible on menu",
    save: "Enregistrer",
  },
  deleteDishButton: {
    delete: "Supprimer",
    deleteDish: "Supprimer le plat",
    areYouSureYouWantToDeleteThisDish:
      "Êtes-vous sûr de vouloir supprimer ce plat",
    cancel: "Annuler",
  },
  deleteVariantButton: {
    delete: "Supprimer",
    deleteVariant: "Supprimer la variante",
    areYouSureYouWantToDeleteThisVariant:
      "Êtes-vous sûr de vouloir supprimer cette variante",
    cancel: "Annuler",
  },
  dishForm: {
    descriptionPlaceholder: "Pierogi russes avec oignons frits et bacon.",
    dishName: "Nom du plat",
    dishDescription: "Description du plat",
    priceInPLN: "Prix",
    dishPhoto: "Photo du plat",
    categoryLabel: "Catégorie",
    macronutrientsButton: "Macronutriments",
    calories: "Calories",
    protein: "Protéines (g)",
    carbs: "Glucides (g)",
    fat: "Lipides (g)",
    weight: "Poids (g)",
    macronutrientsDescription:
      "Ces champs sont optionnels. Vos clients l'apprécieraient !",
    ingredientsLabel: "Ingrédients",
    ingredientsPlaceholder: "Tapez pour ajouter des ingrédients...",
    addIngredient: "Ajouter",
    isVisible: "Visible on menu",
  },
  menuForm: {
    save: "Enregistrer",
    menuLogoImage: "Logo du restaurant",
    backgroundImage: "Image de fond du restaurant",
    nameOfRestaurant: "Nom du restaurant",
    city: "Ville",
    streetAndNumber: "Rue et numéro",
    phoneNumber: "Numéro de téléphone",
    currencySymbol: "Symbole de devise",
  },
  userAccountNav: {
    dashboard: "Tableau de bord",
    settings: "Paramètres",
    billing: "Facturation",
    logout: "Déconnexion",
  },
  navbar: {
    login: "Connexion",
    home: "Accueil",
    dashboard: "Tableau de bord",
    features: "Fonctionnalités",
    pricing: "Tarifs",
    faqs: "FAQ",
  },
  menuCreator: {
    changeLanguage: "Changer de langue",
    noDishes: "Aucun plat",
    noDishesDescription:
      "Vous n'avez pas encore créé de plats pour cette catégorie.",
    AddDishesToCategory: "Ajouter des plats à la catégorie",
    noCategory: "Aucune catégorie",
    dishesList: "Liste des plats",
    categoryNotTranslated: "Catégorie non traduite",
    dishNotTranslated:
      "Plat non traduit. Veuillez ajouter des traductions pour toutes les langues avant de publier le menu.",
    variantsNotTranslated: "Une des variantes n'est pas traduite",
    variantNotTranslated: "La variante n'est pas traduite",
    variants: "Variantes",
  },
  menuPdfGenerator: {
    menu: "MENU",
    generatePDFToPrint: "Générer un PDF pour l'impression",
  },
  languageSelector: {
    saved: "Enregistré",
    changesSaved: "Les modifications ont été enregistrées",
    save: "Enregistrer",
  },
  sidebar: {
    menu: "Menu",
    restaurant: "Restaurant",
    QRMenu: "Menu QR",
    edit: "Modifier",
    restaurantMenu: "Menu du Restaurant",
    overview: "Aperçu",
    menuEditor: "Éditeur de Menu",
    settings: "Paramètres",
    backToDashboard: "Retour au tableau de bord",
  },
  restaurantDashboard: {
    menuNotFound: "Menu non trouvé",
    restaurant: "Restaurant",
    publish: "Publier",
    unpublish: "Dépublier",
    manageMenu: "Gérer le menu",
    settings: "Paramètres",
    availableLanguages: "Langues disponibles pour le menu :",
    yourQRCode: "Votre code QR",
    menuPreview: "Aperçu du menu",

    menuPublished: "publié",
    menuNotPublished: "non publié",
    defaultLanguage: "Langue par défaut du menu",
    upgradeAccount: "Abonnez-vous à un plan pour activer votre menu",
    menuUnpublishedNotification: "Le menu a été dépublié",
    menuUnpublishedNotificationDescription:
      "Votre menu a été dépublié. Les utilisateurs ne pourront pas voir votre menu.",
    menuPublishedNotification: "Le menu a été publié",
    menuPublishedNotificationDescription:
      "Votre menu a été publié. Les utilisateurs pourront voir votre menu.",
    viewQRCode: "Voir le code QR",
    scanQRCode: "Scannez ce code QR pour voir votre menu",
    linkCopied: "Lien copié !",
    linkCopiedDesc: "URL du menu copié dans le presse-papiers",
    copyLink: "Copier le lien",
    qrDownloaded: "QR téléchargé !",
    qrDownloadedDesc: "Code QR enregistré en PNG",
    downloadQR: "Télécharger le code QR",
    viewLiveMenu: "Voir votre menu en direct",
    editDishes: "Modifier plats et catégories",
  },
  languageToggle: {
    toggleLanguage: "Changer de langue",
  },
  imageUploadInput: {
    restore: "Restaurer",
  },
  cropImageModal: {
    adjustImage: "Ajuster l'image",
    close: "Fermer",
  },
  colorModeToggle: {
    toggleTheme: "Changer le thème",
    light: "Clair",
    dark: "Sombre",
    system: "Système",
  },
  landingPage: {
    backgroundAlt: "Image de fond de la page d'accueil",
    section1: {
      header: "Menu en ligne",
      headerHighlight: "innovant",
      headerSuffix: "pour votre restaurant",
      description:
        "Créez et personnalisez des menus en ligne et obtenez vos propres codes QR pour offrir aux clients commodité et commande rapide",
      getStarted: "Commencer",
      learnMore: "En savoir plus",
      featuredOn: "Présenté sur",
      productHunt: "Product Hunt",
      heroImageAlt: "Image principale",
      credit: "Créé par",
    },
    section2: {
      showcaseAlt: "Image de présentation",
      featuresTitle: "Nos fonctionnalités puissantes...",
      restaurantSuccess: "Le succès de votre restaurant !",
      discoverWhy:
        "Découvrez pourquoi notre projet est la solution parfaite pour votre restaurant",
      createCustomize: "Créer et personnaliser",
      onlineMenus: "des menus en ligne",
      onlineMenusDescription:
        "Créez des menus en ligne attrayants en quelques étapes faciles. Personnalisez-les selon votre style et les changements de menu saisonniers, sans connaissances techniques.",
      generateQR: "Générer",
      qrCodes: "des codes QR",
      streamlinedOrders: "pour des commandes simplifiées",
      qrCodesDescription:
        "Générez des codes QR uniques qui permettent à vos clients de scanner le menu et de passer des commandes sans contact. Cela accélère le service et améliore la sécurité.",
      easyMenu: "Gestion facile du menu",
      priceManagement: "et des prix",
      menuPriceManagementDescription:
        "Contrôlez votre menu et vos prix de n'importe où. Mettez-les à jour en temps réel, en répondant aux changements du marché et saisonniers.",
      manageOnlineOrders: "Gérer les commandes en ligne",
      manageOnlineOrdersDescription:
        "En collectant des données sur les commandes et les préférences des clients, vous pouvez personnaliser les menus, les offres promotionnelles et les services en fonction de leurs besoins, ce qui conduit à la fidélité et aux bénéfices.",
      enhanceCustomerService: "Améliorer le service client",
      enhanceCustomerServiceDescription:
        "Améliorez la qualité du service avec un menu en ligne plus facile et plus intuitif. Vos clients obtiennent un accès plus rapide et plus personnalisé aux plats.",
      showcaseMobileAlt: "Image de présentation mobile",
    },
    section3: {
      pricingTitle: "Plans tarifaires",
      planPro: "Plan Pro",
      oneMonthFree: "(1 mois d'essai gratuit)",
      enterprise: "Entreprise",
      contactUs: "(Contactez-nous)",
    },
    pricing: {
      toggle: {
        monthly: "Mensuel",
        annually: "Annuel",
      },
      standard: {
        name: "Standard",
        description:
          "Innovez votre expérience culinaire avec des menus en ligne.",
        feature1: "Créer un menu pour votre restaurant",
        feature2: "Afficher les macronutriments, les allergènes et plus encore",
        feature3: "Traductions du menu",
      },
      enterprise: {
        name: "Entreprise",
        price: "Nous contacter",
        yearlyPrice: "Nous contacter",
        description:
          "Gérez tous les restaurants avec nos fonctionnalités puissantes et nos intégrations.",
        feature1: "Domaine personnalisé",
        feature2: "Marque personnalisée",
        feature3: "Support 24/7",
        extraBenefits: "Tout ce qui est dans le plan gratuit, plus",
      },
    },
    // Nouveau contenu de la page d'accueil
    hero: {
      title: "Menus QR Modernes",
      titleHighlight: "pour Restaurants",
      subtitle:
        "Support multilingue. Zéro frais d'impression. Mises à jour instantanées. Créez un menu que vos clients scannent, lisent dans leur langue et adorent.",
      saveMoney: "Économisez",
      noPrintingCosts: "Plus de frais d'impression",
      updateInstantly: "Mise à Jour Instantanée",
      changePricesSeconds: "Modifiez prix et articles en secondes",
      excellentOn: "Excellent sur",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Commencez en 4 Étapes Simples",
      step1: "Ajoutez Votre Restaurant",
      step2: "Créez Votre Menu",
      step3: "Imprimez Votre Code QR",
      step4: "Les Clients Scannent et Commandent",
    },
    features: {
      tagline: "Pourquoi FeastQR",
      title: "Gagnez du Temps, Économisez,",
      titleHighlight: "Atteignez Tous",
      subtitle:
        "Trois fonctionnalités puissantes qui aident les restaurants à croître intelligemment.",
      multiLanguage: {
        title: "Menus",
        titleSuffix: "Multilingues",
        description:
          "Proposez votre menu en arabe, anglais, français, espagnol et plus de 15 autres langues. Touristes et locaux peuvent lire votre menu dans leur langue.",
      },
      zeroPrinting: {
        title: "Zéro",
        titleSuffix: "Frais d'Impression",
        description:
          "Arrêtez de réimprimer des menus à chaque changement de prix. Mettez à jour votre menu numérique une fois et chaque client voit instantanément la dernière version.",
      },
      instantUpdates: {
        title: "Mises à Jour",
        titleSuffix: "Instantanées",
        description:
          "Changez un plat, mettez à jour un prix ou ajoutez une photo — cela prend des secondes. Les clients scannant votre code QR voient toujours le menu le plus frais.",
      },
    },
    showcase: {
      tagline: "Pour les Restaurateurs",
      title: "Gérez Votre Restaurant Plus Intelligemment",
      description:
        "Arrêtez de gaspiller de l'argent sur des menus imprimés qui deviennent obsolètes. Avec FeastQR, vous mettez à jour votre menu une fois et chaque client voit la dernière version — sans réimpression.",
      feature1: "Mettez à jour prix et articles instantanément",
      feature2: "Éliminez les frais d'impression pour toujours",
      feature3: "Servez facilement les clients internationaux",
    },
    mobileShowcase: {
      tagline: "Pour Vos Clients",
      title: "Une Meilleure Expérience Culinaire",
      description:
        "Les clients scannent votre code QR et voient instantanément votre menu dans leur langue — pas de téléchargement d'app, pas d'attente. C'est rapide, fluide et fonctionne sur tous les téléphones.",
      worksOnAnyPhone: "Fonctionne sur Tous les Téléphones",
      languages15Plus: "15+ Langues",
      noAppNeeded: "Pas d'App Nécessaire",
    },
    newPricing: {
      tagline: "Plans Tarifaires",
      title: "Simple, Transparent",
      titleHighlight: "Tarification",
      subtitle:
        "Choisissez le plan qui convient à votre restaurant. Tous les plans incluent une facturation annuelle sans frais cachés.",
      discount: "-30%",
      mostPopular: "Le Plus Populaire",
      paymentNote:
        "Paiement par virement bancaire. Accès instantané à votre compte avec des conditions de paiement flexibles de 24 heures.",
      starter: {
        name: "Starter",
        subtitle: "1 Restaurant",
        originalPrice: "99€",
        price: "69€",
        period: "/an",
        description: "Parfait pour les restaurants mono-site",
        feature1: "Gérer 1 restaurant",
        feature2: "Menu QR numérique avec mises à jour instantanées",
        feature3: "Support multilingue (AR, EN, FR, ES, PL)",
        feature4: "Catégories de menu et variantes de plats",
        feature5: "Infos nutritionnelles et tags diététiques",
        feature6: "Génération de codes QR et URL de menu unique",
        feature7: "Publier/dépublier les menus à tout moment",
        buttonText: "Essai Gratuit 7 Jours",
      },
      pro: {
        name: "Pro",
        subtitle: "Jusqu'à 3 Restaurants",
        originalPrice: "271€",
        price: "190€",
        period: "/an",
        description: "Idéal pour les groupes de restaurants en croissance",
        feature1: "Gérer jusqu'à 3 restaurants",
        feature2: "Toutes les fonctionnalités Starter par restaurant",
        feature3: "Tableau de bord multi-restaurants",
        feature4: "Support d'intégration personnalisé",
        feature5: "Menus multilingues par restaurant",
        feature6: "Génération de code QR par emplacement",
        feature7: "Support client prioritaire",
        buttonText: "Choisir Pro",
      },
      business: {
        name: "Business",
        subtitle: "Plus de 3 Restaurants",
        price: "Personnalisé",
        period: "/an",
        description: "Idéal pour les franchises et grands groupes",
        feature1: "Gérer 3+ restaurants",
        feature2: "Toutes les fonctionnalités Pro",
        feature3: "Tarification flexible par restaurant",
        feature4: "Intégration personnalisée et support prioritaire",
        feature5: "Menus multilingues pour tous les sites",
        feature6: "Gestion de compte dédiée",
        feature7: "Parfait pour les franchises",
        buttonText: "Contacter les Ventes",
      },
    },
    faqs: {
      tagline: "Des Questions ?",
      title: "Questions",
      titleHighlight: "Fréquentes",
      subtitle:
        "Tout ce que vous devez savoir sur FeastQR et les menus numériques",
      q1: {
        question: "Comment FeastQR me fait-il économiser de l'argent ?",
        answer:
          "Avec FeastQR, vous n'avez plus jamais à réimprimer de menus. Chaque fois que vous changez un prix, ajoutez un plat ou mettez à jour vos offres, votre menu numérique se met à jour instantanément — sans frais supplémentaires. Imprimez une fois (juste votre code QR) et c'est fini pour toujours.",
      },
      q2: {
        question: "Quelles langues FeastQR supporte-t-il ?",
        answer:
          "FeastQR supporte plus de 15 langues dont l'arabe, l'anglais, le français, l'espagnol, l'allemand, l'italien, le portugais, le chinois et plus. Vos clients tapent simplement pour changer de langue — parfait pour les zones touristiques.",
      },
      q3: {
        question: "À quelle vitesse puis-je mettre à jour mon menu ?",
        answer:
          "Instantanément. Changez un prix, marquez un article comme épuisé ou ajoutez un nouveau plat — cela ne prend que quelques secondes. Dès que vous enregistrez, chaque client scannant votre code QR voit le menu mis à jour immédiatement.",
      },
      q4: {
        question: "Mes clients doivent-ils télécharger une app ?",
        answer:
          "Non. Les clients scannent simplement votre code QR avec l'appareil photo de leur téléphone et votre menu s'ouvre directement dans leur navigateur. Pas de téléchargements, pas d'inscriptions — juste une expérience instantanée et fluide.",
      },
      q5: {
        question: "Y a-t-il un plan gratuit pour commencer ?",
        answer:
          "Oui ! Notre plan Starter gratuit vous permet de créer un menu basique avec jusqu'à 10 articles et un code QR. C'est la façon parfaite d'essayer FeastQR avant de passer à la version supérieure.",
      },
      q6: {
        question: "Puis-je ajouter des photos à mes articles de menu ?",
        answer:
          "Absolument. Téléchargez des photos pour n'importe quel article de menu pour rendre vos plats irrésistibles. Les images de haute qualité aident les clients à décider plus vite.",
      },
    },
    cta: {
      title: "Nous Numérisons Votre Menu Pour Vous",
      subtitle:
        "Vous avez un menu papier ou un livret de menu ? Envoyez-le-nous par email et notre équipe le transformera en un beau menu numérique — prêt pour les codes QR et les mises à jour instantanées.",
      contactUs: "Nous Contacter",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Enregistré",
    changeSavedDescription: "Les modifications ont été enregistrées",
    save: "Enregistrer",
  },
  notFound: {
    title: "Page non trouvée",
    goBack: "Retour à la page principale",
  },
  errorPage: {
    title: "Une erreur s'est produite",
    description:
      "Nous nous excusons ! Si le problème persiste, veuillez nous contacter à",
    tryAgain: "Réessayer",
    goBack: "Retour à la page principale",
  },
  tags: {
    keto: "Kéto",
    vegan: "Végan",
    vegetarian: "Végétarien",
    glutenFree: "Sans gluten",
    lactoseFree: "Sans lactose",
    lowCarb: "Faible en glucides",
    highProtein: "Riche en protéines",
    lowFat: "Faible en gras",
    highFiber: "Riche en fibres",
    sugarFree: "Sans sucre",
    organic: "Bio",
  },
  dishVariantForm: {
    variantName: "Nom de la variante",
    variantDescription: "Description de la variante",
    priceInPLN: "Prix",
    variantNamePlaceholder: "Formule",
    variantDescriptionPlaceholder:
      "La formule comprend des frites et une boisson.",
  },
  addDishVariantButton: {
    edit: "Modifier",
    addVariant: "Ajouter une variante",
    editVariant: "Modifier la variante",
  },
  globalMetadata: {
    title: "Menu en ligne pour votre restaurant",
    description:
      "Créez et personnalisez des menus en ligne et générez vos propres codes QR pour offrir aux clients commodité et commande rapide.",
    keywords:
      "menu, restaurant, en ligne, QR, commandes, restauration, restaurants, nourriture, restaurant, gastronomie",
    category: "Restaurant",
    openGraph: {
      title: "Menu en ligne pour votre restaurant",
      description:
        "Créez et personnalisez des menus en ligne et générez vos propres codes QR pour offrir aux clients commodité et commande rapide.",
      type: "website",
      url: "https://www.feastqr.com/",
      image: "https://www.feastqr.com/og-image.png",
      siteName: "FeastQR - créez votre menu en ligne",
      locale: "fr_FR",
    },
    twitter: {
      title: "Menu en ligne pour votre restaurant",
      description:
        "Créez et personnalisez des menus en ligne et générez vos propres codes QR pour offrir aux clients commodité et commande rapide.",
    },
  },
  googleReviewGuideModal: {
    title: "Comment ajouter un lien d'avis Google à votre menu ?",
    step: "Étape {step}",
    description:
      "Créez un lien d'avis Google pour votre restaurant et ajoutez-le à votre menu. Ainsi, vos clients pourront laisser un avis sur votre restaurant dans Google.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Trouvez votre restaurant sur Google Maps",
      step2: "2. Cliquez sur 'Rédiger un avis'",
      step3:
        "3. Copiez le lien de la barre d'adresse et collez-le dans le champ 'Lien d'avis Google' dans l'onglet 'Restaurant' de l'éditeur de menu",
    },
    googleDashboard: {
      name: "Tableau de bord Google My Business",
      step1: "Accédez au tableau de bord Google My Business",
      step2:
        "Si vous avez plusieurs emplacements, sélectionnez l'emplacement auquel vous souhaitez ajouter un lien d'avis.",
      step3: "Cliquez sur 'Accueil' dans le menu de gauche",
      step4: "Cliquez sur 'Obtenir plus d'avis'",
      step5: "Copiez le lien de la barre d'adresse. ",
      step6:
        "Collez le lien dans le champ 'Lien d'avis Google' dans l'onglet 'Restaurant' de l'éditeur de menu",
    },
    ready: "Prêt !",
  },
  socialMediaForm: {
    title: "Réseaux sociaux",
    facebookPlaceholder: "Lien Facebook",
    instagramPlaceholder: "Lien Instagram",
    googlePlaceholder: "Lien d'avis Google",
    save: "Enregistrer",
    description:
      "Ajoutez des liens vers vos réseaux sociaux pour augmenter la portée de votre restaurant.",
    updatedToastTitle: "Liens de réseaux sociaux mis à jour",
    updatedToastDescription:
      "Vos liens de réseaux sociaux ont été mis à jour avec succès",
  },
  toastCommon: {
    errorTitle: "Erreur",
    errorDescription: "Quelque chose s'est mal passé",
  },
  menuPrintCreator: {
    title: "Créateur de carte QR Code",
    socialMediaLabel: "Réseaux sociaux",
    socialMediaDescription:
      "Ajoutez vos comptes de réseaux sociaux à votre menu pour augmenter vos abonnés.",
    instagramHandlePlaceholder: "Compte Instagram",
    facebookHandlePlaceholder: "Compte Facebook",
    wifiPasswordLabel: "Mot de passe Wi-Fi",
    wifiPasswordDescription:
      "Si vous avez un mot de passe Wi-Fi, ajoutez-le à votre menu pour faciliter la connexion de vos clients.",
    wifiPasswordPlaceholder: "Votre mot de passe Wi-Fi",
    restaurantNameLabel: "Ajouter le nom du restaurant",
    qrCodeEnabledLabel: "Inclure le logo dans le code QR",
  },
  billing: {
    heading: "Facturation",
    description:
      "Gérez vos informations de facturation et votre plan d'abonnement.",
    cancel: "Annuler",
    areYouSureYouWantToCancelSubscription:
      "Êtes-vous sûr de vouloir annuler votre abonnement ?",
    sadToSeeYouGo:
      "Nous sommes tristes de vous voir partir :(, si vous avez des commentaires qui peuvent nous aider à nous améliorer, veuillez nous écrire à : support@feastqr.com",
    continue: "Continuer",
    plan: "Plan",
    trialDaysRemaining: "Essai de {{days}} jours",
    currentPeriod: "Période Actuelle",
    nextBillingDate: "Prochaine Date de Facturation",
    startedAt: "Membre Depuis",
    viewPlans: "Voir les Plans",
    scheduleCancellation: "Planifier l'Annulation",
    confirmCancellation: "Confirmer l'Annulation",
    scheduling: "Planification...",
    cancellationNote:
      "Votre abonnement restera actif jusqu'à la fin de la période de facturation actuelle.",
    cancellationScheduled: "Annulation Planifiée",
    cancellationScheduledTitle: "Annulation Planifiée",
    cancellationScheduledMessage:
      "Votre abonnement est planifié pour être annulé le {{date}}",
    subscriptionPlan: "Plan d'abonnement",
    subscriptionDescription:
      "Menu en ligne et code QR pour que vos clients puissent scanner.",
    youAreCurrentlyOn: {
      firstPart: "Votre plan : ",
      premium: "premium",
      free: "gratuit",
    },
    customerPortal: {
      goTo: "Accédez à votre portail client pour gérer votre abonnement.",
      description:
        "Consultez l'historique des paiements, téléchargez les factures et gérez les abonnements et les méthodes de paiement.",
      title: "Portail client",
    },
  },
  contactUsCard: {
    title: `Fournissez-nous votre menu actuel, et nous nous occuperons de tout—de la conception et de l'intégration à la configuration.`,
    subtitle:
      "Notre équipe est prête à vous aider. Faites confiance à notre service de créateur de menu QR ; nous ferons tout pour vous, en créant l'expérience de menu ultime avec une intégration QR transparente et des mises à jour en temps réel.",
    contactUs: "Contactez-nous :",
  },
  affiliates: {
    title: "Affiliés",
    description: "Gérez votre système d'affiliés",
    comingSoon: "Bientôt disponible !",
  },
  transactions: {
    heading: "Transactions",
    description: "Consultez votre historique de paiements et vos factures.",
    paymentHistory: "Historique des Paiements",
    historyDescription: "Tous vos paiements et factures de Paddle.",
    date: "Date",
    invoice: "Facture",
    product: "Produit",
    status: "Statut",
    amount: "Montant",
    noTransactions: "Aucune transaction pour le moment",
    noTransactionsDescription:
      "Votre historique de paiements apparaîtra ici après votre premier achat.",
  },
  notifications: {
    menuNotFound: "Menu non trouvé",
    subscriptionCancelled: "Abonnement annulé",
    subscriptionCancelledDescription:
      "N'hésitez pas à nous faire part de vos commentaires sur la façon dont nous pouvons nous améliorer ! support@feastqr.com",
    somethingWentWrong: "Quelque chose s'est mal passé",
    tryAgainLater: "Réessayez plus tard.",
  },
  footer: {
    description:
      "Créez de beaux menus numériques et codes QR pour votre restaurant. La façon moderne de présenter vos offres.",
    product: "Produit",
    aboutUs: "À propos de nous",
    whatWeDo: "Ce que nous faisons",
    contactUs: "Nous contacter",
    followUs: "Suivez-nous",
    legal: "Légal",
    privacyPolicy: "Politique de confidentialité",
    termsAndConditions: "Termes & Conditions",
    refundPolicy: "Politique de remboursement",
    discordCommunity: "Communauté Discord",
    twitterPage: "Page Twitter",
    ventures: "Miłosz Jankiewicz ventures.",
  },
  paymentSuccess: {
    title: "Paiement réussi",
    message: "Succès ! Votre paiement est terminé et tout est prêt.",
    goToDashboard: "Aller au tableau de bord",
    poweredBy: "Propulsé par",
  },
  restaurantProfile: {
    allCategories: "Toutes les Catégories",
    noDishes: "Aucun plat disponible dans cette catégorie.",
    welcomeMessage:
      "Bienvenue dans notre restaurant ! Découvrez notre délicieux menu.",
  },
  dishDetails: {
    close: "Fermer",
    nutritionalInfo: "Informations nutritionnelles",
    calories: "Calories",
    protein: "Protéines",
    carbs: "Glucides",
    fat: "Lipides",
    weight: "Poids",
    ingredients: "Ingrédients",
    noAdditionalInfo: "Aucune information supplémentaire disponible",
  },
};

export default messages;
