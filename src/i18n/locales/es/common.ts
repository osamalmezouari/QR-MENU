import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Iniciar sesión",
    emailLabel: "Correo electrónico",
    passwordLabel: "Contraseña",
    submitButton: "Iniciar sesión",
    forgotPasswordButton: "¿Olvidaste tu contraseña?",
    registerButton: "Registrarse",
  },
  register: {
    title: "Registrarse",
    submitButton: "Registrarse",
    loginButton: "Iniciar sesión",
    checkYourEmailForConfirmation: "Revisa tu correo para confirmar",
  },
  resetPassword: {
    title: "Restablecer contraseña",
    emailLabel: "Correo electrónico",
    resetButton: "Restablecer",
    checkYourEmailToReset: "Revisa tu correo para restablecer tu contraseña",
    checkYourEmail: "Revisa tu correo",
    passwordChangedSuccesfully: "Contraseña cambiada exitosamente",
  },
  commonValidation: {
    required: "Este campo es obligatorio",
    email: "Este campo debe ser una dirección de correo válida",
    passwordConfirm: "Las contraseñas deben coincidir",
  },
  common: {
    emailLabel: "Correo electrónico",
    passwordLabel: "Contraseña",
    passwordConfirmLabel: "Confirmar contraseña",
    backButton: "Volver",
    noTranslation: "Sin traducción",
    passwordSpecialCharacterValidation:
      "La contraseña debe contener un carácter especial",
    passwordLengthValidation: "La contraseña debe tener al menos 8 caracteres",
    passwordUppercaseValidation: "La contraseña debe contener una mayúscula",
    passwordLowercaseValidation: "La contraseña debe contener una minúscula",
    passwordConfirmationValidation: "Las contraseñas deben coincidir",
    confirmYourEmail: "Confirma tu correo",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "Restaurantes",
    headingText: "Crea y gestiona tus restaurantes.",
    createMenu: "Crear restaurante",
    noMenusCreated: "No hay restaurantes creados",
    noMenusCreatedDescription: "Aún no has creado ningún restaurante",
    restaurantsUsed: "restaurantes",
    upgradePlan: "Mejorar plan",
    subscribeToPlan: "Suscribirse a un plan",
    limitReached:
      "Has alcanzado el límite de restaurantes de tu plan. Mejora para crear más.",
    noSubscription:
      "Necesitas una suscripción activa para crear restaurantes. Por favor, suscríbete a un plan.",
  },
  menuCard: {
    published: "Publicado",
    notPublished: "No publicado",
  },
  dashboardSidenav: {
    menus: "Restaurantes",
    billing: "Facturación",
    transactions: "Transacciones",
    affiliates: "Afiliados",
    settings: "Configuración",
  },
  settingsPage: {
    headerDescription: "Gestiona la configuración de tu cuenta",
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
    header: "Crear",
    title: "Crea tu restaurante",
  },
  editMenu: {
    header: "Editar",
    title: "Edita tu restaurante",
  },
  menuOperations: {
    editMenu: "Editar menú",
    deleteMenu: "Eliminar menú",
    areYouSureYouWantToDeleteThisMenu:
      "¿Estás seguro de que quieres eliminar este menú?",
    itCannotBeUndone: "Esta operación no se puede deshacer",
    cancel: "Cancelar",
    delete: "Eliminar",
    open: "Abrir",
    menuDeleted: "Menú eliminado",
    menuDeletedDescription: "Tu menú ha sido eliminado exitosamente",
  },
  addCategoryButton: {
    addCategory: "Agregar categoría",
    editCategory: "Editar categoría",
    edit: "Editar",
  },
  addDishButton: {
    addDish: "Agregar plato",
    editDish: "Editar plato",
    edit: "Editar",
  },
  categoryForm: {
    isVisible: "Visible en el menú",
    save: "Guardar",
  },
  deleteDishButton: {
    delete: "Eliminar",
    deleteDish: "Eliminar plato",
    areYouSureYouWantToDeleteThisDish:
      "¿Estás seguro de que quieres eliminar este plato?",
    cancel: "Cancelar",
  },
  deleteVariantButton: {
    delete: "Eliminar",
    deleteVariant: "Eliminar variante",
    areYouSureYouWantToDeleteThisVariant:
      "¿Estás seguro de que quieres eliminar esta variante?",
    cancel: "Cancelar",
  },
  dishForm: {
    descriptionPlaceholder: "Pierogi rusos con cebolla frita y tocino.",
    dishName: "Nombre del plato",
    dishDescription: "Descripción del plato",
    priceInPLN: "Precio",
    dishPhoto: "Foto del plato",
    categoryLabel: "Categoría",
    macronutrientsButton: "Macronutrientes",
    calories: "Calorías",
    protein: "Proteínas (g)",
    carbs: "Carbohidratos (g)",
    fat: "Grasas (g)",
    weight: "Peso (g)",
    macronutrientsDescription:
      "Estos campos son opcionales. ¡Tus clientes lo apreciarán!",
    ingredientsLabel: "Ingredientes",
    ingredientsPlaceholder: "Escribe para agregar ingredientes...",
    addIngredient: "Agregar",
    isVisible: "Visible en el menú",
  },
  menuForm: {
    save: "Guardar",
    menuLogoImage: "Logo del restaurante",
    backgroundImage: "Imagen de fondo del restaurante",
    nameOfRestaurant: "Nombre del restaurante",
    city: "Ciudad",
    streetAndNumber: "Calle y número",
    phoneNumber: "Número de teléfono",
    currencySymbol: "Símbolo de moneda",
  },
  userAccountNav: {
    dashboard: "Panel",
    settings: "Configuración",
    billing: "Facturación",
    logout: "Cerrar sesión",
  },
  navbar: {
    login: "Iniciar sesión",
    home: "Inicio",
    dashboard: "Panel de control",
    features: "Características",
    pricing: "Precios",
    faqs: "Preguntas frecuentes",
    contact: "Contacto",
  },
  menuCreator: {
    changeLanguage: "Cambiar idioma",
    noDishes: "Sin platos",
    noDishesDescription: "Aún no has creado platos para esta categoría.",
    AddDishesToCategory: "Agregar platos a la categoría",
    noCategory: "Sin categoría",
    dishesList: "Lista de platos",
    categoryNotTranslated: "Categoría no traducida",
    dishNotTranslated:
      "Plato no traducido. Agrega traducciones para todos los idiomas antes de publicar el menú.",
    variantsNotTranslated: "Una de las variantes no está traducida",
    variantNotTranslated: "La variante no está traducida",
    variants: "Variantes",
  },
  menuPdfGenerator: {
    menu: "MENÚ",
    generatePDFToPrint: "Generar PDF para imprimir",
  },
  languageSelector: {
    saved: "Guardado",
    changesSaved: "Los cambios han sido guardados",
    save: "Guardar",
  },
  sidebar: {
    menu: "Menú",
    restaurant: "Restaurante",
    QRMenu: "Menú QR",
    edit: "Editar",
    restaurantMenu: "Menú del Restaurante",
    overview: "Resumen",
    menuEditor: "Editor de Menú",
    settings: "Configuración",
    backToDashboard: "Volver al panel",
  },
  restaurantDashboard: {
    menuNotFound: "Menú no encontrado",
    restaurant: "Restaurante",
    publish: "Publicar",
    unpublish: "Despublicar",
    manageMenu: "Gestionar menú",
    settings: "Configuración",
    availableLanguages: "Idiomas disponibles para el menú:",
    yourQRCode: "Tu código QR",
    menuPreview: "Vista previa del menú",

    menuPublished: "publicado",
    menuNotPublished: "no publicado",
    defaultLanguage: "Idioma predeterminado del menú",
    upgradeAccount: "Suscríbete a un plan para activar tu menú",
    menuUnpublishedNotification: "El menú ha sido despublicado",
    menuUnpublishedNotificationDescription:
      "Tu menú ha sido despublicado. Los usuarios no podrán ver tu menú.",
    menuPublishedNotification: "El menú ha sido publicado",
    menuPublishedNotificationDescription:
      "Tu menú ha sido publicado. Los usuarios podrán ver tu menú.",
    viewQRCode: "Ver código QR",
    scanQRCode: "Escanea este código QR para ver tu menú",
    linkCopied: "¡Enlace copiado!",
    linkCopiedDesc: "URL del menú copiado al portapapeles",
    copyLink: "Copiar enlace",
    qrDownloaded: "¡QR descargado!",
    qrDownloadedDesc: "Código QR guardado como PNG",
    downloadQR: "Descargar código QR",
    viewLiveMenu: "Ver tu menú en vivo",
    editDishes: "Editar platos y categorías",
  },
  languageToggle: {
    toggleLanguage: "Cambiar idioma",
  },
  imageUploadInput: {
    restore: "Restaurar",
  },
  cropImageModal: {
    adjustImage: "Ajustar imagen",
    close: "Cerrar",
  },
  colorModeToggle: {
    toggleTheme: "Cambiar tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  },
  landingPage: {
    backgroundAlt: "Imagen de fondo de la página principal",
    section1: {
      header: "Menú en línea",
      headerHighlight: "innovador",
      headerSuffix: "para tu restaurante",
      description:
        "Crea y personaliza menús en línea y obtén tus propios códigos QR para brindar a los clientes comodidad y pedidos rápidos",
      getStarted: "Comenzar",
      learnMore: "Más información",
      featuredOn: "Destacado en",
      productHunt: "Product Hunt",
      heroImageAlt: "Imagen principal",
      credit: "Hecho por",
    },
    section2: {
      showcaseAlt: "Imagen de presentación",
      featuresTitle: "Nuestras potentes funciones...",
      restaurantSuccess: "¡El éxito de tu restaurante!",
      discoverWhy:
        "Descubre por qué nuestro proyecto es la solución perfecta para tu restaurante",
      createCustomize: "Crear y personalizar",
      onlineMenus: "menús en línea",
      onlineMenusDescription:
        "Crea atractivos menús en línea en unos pocos pasos fáciles. Personalízalos según tu estilo y cambios de menú estacionales, sin necesidad de conocimientos técnicos.",
      generateQR: "Generar",
      qrCodes: "códigos QR",
      streamlinedOrders: "para pedidos simplificados",
      qrCodesDescription:
        "Genera códigos QR únicos que permiten a tus clientes escanear el menú y realizar pedidos sin contacto. Esto acelera el servicio y mejora la seguridad.",
      easyMenu: "Gestión fácil del menú",
      priceManagement: "y precios",
      menuPriceManagementDescription:
        "Controla tu menú y precios desde cualquier lugar. Actualízalos en tiempo real, respondiendo a los cambios del mercado y estacionales.",
      manageOnlineOrders: "Gestionar pedidos en línea",
      manageOnlineOrdersDescription:
        "Al recopilar datos sobre pedidos y preferencias de los clientes, puedes personalizar menús, ofertas promocionales y servicios según sus necesidades, lo que genera lealtad y ganancias.",
      enhanceCustomerService: "Mejorar el servicio al cliente",
      enhanceCustomerServiceDescription:
        "Mejora la calidad del servicio con un menú en línea más fácil e intuitivo. Tus clientes obtienen un acceso más rápido y personalizado a los platos.",
      showcaseMobileAlt: "Imagen de presentación móvil",
    },
    section3: {
      pricingTitle: "Planes de precios",
      planPro: "Plan Pro",
      oneMonthFree: "(1 mes de prueba gratis)",
      enterprise: "Empresa",
      contactUs: "(Contáctanos)",
    },
    pricing: {
      toggle: {
        monthly: "Mensual",
        annually: "Anual",
      },
      standard: {
        name: "Estándar",
        description: "Innova tu experiencia gastronómica con menús en línea.",
        feature1: "Crear menú para tu restaurante",
        feature2: "Mostrar macronutrientes, alérgenos y más",
        feature3: "Traducciones del menú",
      },
      enterprise: {
        name: "Empresa",
        price: "Contáctanos",
        yearlyPrice: "Contáctanos",
        description:
          "Gestiona todos los restaurantes con nuestras potentes funciones e integraciones.",
        feature1: "Dominio personalizado",
        feature2: "Marca personalizada",
        feature3: "Soporte 24/7",
        extraBenefits: "Todo en el plan gratuito, más",
      },
    },
    // Nuevo contenido de la página principal
    hero: {
      title: "Menús QR Modernos",
      titleHighlight: "para Restaurantes",
      subtitle:
        "Soporte multilingüe. Cero costos de impresión. Actualizaciones instantáneas. Crea un menú que tus clientes escaneen, lean en su idioma y amen.",
      saveMoney: "Ahorra Dinero",
      noPrintingCosts: "No más costos de impresión",
      updateInstantly: "Actualización Instantánea",
      changePricesSeconds: "Cambia precios y artículos en segundos",
      excellentOn: "Excelente en",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Comienza en 4 Simples Pasos",
      step1: "Agrega tu Restaurante",
      step2: "Crea tu Menú",
      step3: "Imprime tu Código QR",
      step4: "Los Clientes Escanean y Piden",
    },
    features: {
      tagline: "Por qué Restoria QR",
      title: "Ahorra Tiempo, Ahorra Dinero,",
      titleHighlight: "Alcanza a Todos",
      subtitle:
        "Tres potentes características que ayudan a los restaurantes a crecer de manera más inteligente.",
      multiLanguage: {
        title: "Menús",
        titleSuffix: "Multilingües",
        description:
          "Ofrece tu menú en 10 idiomas: árabe, inglés, francés, español, alemán, italiano, portugués, polaco, neerlandés y griego. Turistas y locales pueden leer tu menú en su idioma.",
      },
      zeroPrinting: {
        title: "Cero",
        titleSuffix: "Costos de Impresión",
        description:
          "Deja de reimprimir menús cada vez que cambian los precios. Actualiza tu menú digital una vez y cada cliente ve instantáneamente la última versión.",
      },
      instantUpdates: {
        title: "Actualizaciones",
        titleSuffix: "Instantáneas",
        description:
          "Cambia un plato, actualiza un precio o agrega una foto — toma segundos. Los clientes que escanean tu código QR siempre ven el menú más fresco.",
      },
    },
    showcase: {
      tagline: "Para Dueños de Restaurantes",
      title: "Gestiona tu Restaurante de Forma más Inteligente",
      description:
        "Deja de desperdiciar dinero en menús impresos que se vuelven obsoletos. Con Restoria QR, actualizas tu menú una vez y cada cliente ve la última versión — sin reimprimir.",
      feature1: "Actualiza precios y artículos al instante",
      feature2: "Elimina los costos de impresión para siempre",
      feature3: "10 Idiomas",
      feature4: "Sin App - Funciona en cualquier teléfono",
    },
    newPricing: {
      tagline: "Planes de Precios",
      title: "Simple, Transparente",
      titleHighlight: "Precios",
      subtitle:
        "Elige el plan que se adapte a tu restaurante. Todos los planes incluyen facturación anual sin cargos ocultos.",
      discount: "-30%",
      mostPopular: "Más Popular",
      paymentNote:
        "Pago mediante transferencia bancaria. Obtén acceso instantáneo a tu cuenta con condiciones de pago flexibles de 24 horas.",
      monthly: "Mensual",
      yearly: "Anual",
      perMonth: "/mes",
      savePercent: "Ahorra 29%",
      tax: "precio neto",
      starter: {
        name: "Starter",
        subtitle: "1 Restaurante",
        originalPrice: "$99",
        price: "$69",
        monthlyPrice: "$8",
        period: "/año",
        description: "Perfecto para restaurantes de una ubicación",
        feature1: "Gestiona 1 restaurante",
        feature2: "Menú QR digital con actualizaciones instantáneas",
        feature3: "Soporte multilingüe (10 idiomas)",
        feature4: "Categorías de menú y variantes de platos",
        feature5: "Info nutricional y etiquetas dietéticas",
        feature6: "Genera códigos QR y URL de menú única",
        feature7: "Publica/despublica menús cuando quieras",
        buttonText: "Prueba Gratis 7 Días",
        buttonTextMonthly: "Prueba Gratis 7 Días",
      },
      pro: {
        name: "Pro",
        subtitle: "Hasta 3 Restaurantes",
        originalPrice: "$271",
        price: "$190",
        monthlyPrice: "$22",
        period: "/año",
        description: "Ideal para grupos de restaurantes en crecimiento",
        feature1: "Gestiona hasta 3 restaurantes",
        feature2: "Todas las características Starter por restaurante",
        feature3: "Panel multi-restaurante",
        feature4: "Soporte de integración personalizado",
        feature5: "Menús multilingües por restaurante",
        feature6: "Generación de código QR por ubicación",
        feature7: "Soporte al cliente prioritario",
        buttonText: "Elegir Pro",
      },
      business: {
        name: "Business",
        subtitle: "Más de 3 Restaurantes",
        price: "Personalizado",
        period: "/año",
        description: "Ideal para franquicias y grandes grupos",
        feature1: "Gestiona 3+ restaurantes",
        feature2: "Todas las características Pro",
        feature3: "Precios flexibles por restaurante",
        feature4: "Integración personalizada y soporte prioritario",
        feature5: "Menús multilingües para todas las ubicaciones",
        feature6: "Gestión de cuenta dedicada",
        feature7: "Perfecto para franquicias",
        buttonText: "Contactar Ventas",
      },
    },
    faqs: {
      tagline: "¿Tienes Preguntas?",
      title: "Preguntas",
      titleHighlight: "Frecuentes",
      subtitle:
        "Todo lo que necesitas saber sobre Restoria QR y los menús digitales",
      q1: {
        question: "¿Cómo me ahorra dinero Restoria QR?",
        answer:
          "Con Restoria QR, nunca más necesitas reimprimir menús. Cada vez que cambias un precio, agregas un plato o actualizas tus ofertas, tu menú digital se actualiza instantáneamente — sin costo adicional. Imprime una vez (solo tu código QR) y listo para siempre.",
      },
      q2: {
        question: "¿Qué idiomas soporta Restoria QR?",
        answer:
          "Restoria QR soporta 10 idiomas: árabe, inglés, francés, español, alemán, italiano, portugués, polaco, neerlandés y griego. Tus clientes simplemente tocan para cambiar de idioma — perfecto para áreas turísticas.",
      },
      q3: {
        question: "¿Qué tan rápido puedo actualizar mi menú?",
        answer:
          "Instantáneamente. Cambia un precio, marca un artículo como agotado o agrega un nuevo plato — solo toma segundos. En cuanto guardes, cada cliente que escanee tu código QR ve el menú actualizado inmediatamente.",
      },
      q4: {
        question: "¿Mis clientes necesitan descargar una app?",
        answer:
          "No. Los clientes simplemente escanean tu código QR con la cámara de su teléfono y tu menú se abre directamente en su navegador. Sin descargas, sin registros — solo una experiencia instantánea y fluida.",
      },
      q5: {
        question: "¿Hay un plan gratuito para comenzar?",
        answer:
          "¡Sí! Nuestro plan Starter gratuito te permite crear un menú básico con hasta 10 artículos y un código QR. Es la forma perfecta de probar Restoria QR antes de actualizar.",
      },
      q6: {
        question: "¿Puedo agregar fotos a los artículos de mi menú?",
        answer:
          "Absolutamente. Sube fotos para cualquier artículo del menú para hacer que tus platos se vean irresistibles. Las imágenes de alta calidad ayudan a los clientes a decidir más rápido.",
      },
    },
    cta: {
      title: "Digitalizamos Tu Menú Por Ti",
      subtitle:
        "¿Tienes un menú en papel o un libro de menús? Envíanoslo por correo electrónico y nuestro equipo lo transformará en un hermoso menú digital — listo para códigos QR y actualizaciones instantáneas.",
      contactUs: "Contáctanos",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Guardado",
    changeSavedDescription: "Los cambios han sido guardados",
    save: "Guardar",
  },
  notFound: {
    title: "Página no encontrada",
    goBack: "Volver a la página principal",
  },
  errorPage: {
    title: "Ocurrió un error",
    description: "¡Lo sentimos! Si el problema persiste, contáctanos en",
    tryAgain: "Intentar de nuevo",
    goBack: "Volver a la página principal",
  },
  tags: {
    keto: "Keto",
    vegan: "Vegano",
    vegetarian: "Vegetariano",
    glutenFree: "Sin gluten",
    lactoseFree: "Sin lactosa",
    lowCarb: "Bajo en carbohidratos",
    highProtein: "Alto en proteínas",
    lowFat: "Bajo en grasas",
    highFiber: "Alto en fibra",
    sugarFree: "Sin azúcar",
    organic: "Orgánico",
  },
  dishVariantForm: {
    variantName: "Nombre de la variante",
    variantDescription: "Descripción de la variante",
    priceInPLN: "Precio",
    variantNamePlaceholder: "Combo",
    variantDescriptionPlaceholder:
      "El combo incluye papas fritas y una bebida.",
  },
  addDishVariantButton: {
    edit: "Editar",
    addVariant: "Agregar variante",
    editVariant: "Editar variante",
  },
  globalMetadata: {
    title: "Menú en línea para tu restaurante",
    description:
      "Crea y personaliza menús en línea y genera tus propios códigos QR para brindar a los clientes comodidad y pedidos rápidos.",
    keywords:
      "menú, restaurante, en línea, QR, pedidos, comida, restaurantes, gastronomía",
    category: "Restaurante",
    openGraph: {
      title: "Menú en línea para tu restaurante",
      description:
        "Crea y personaliza menús en línea y genera tus propios códigos QR para brindar a los clientes comodidad y pedidos rápidos.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - crea tu menú en línea",
      locale: "es_ES",
    },
    twitter: {
      title: "Menú en línea para tu restaurante",
      description:
        "Crea y personaliza menús en línea y genera tus propios códigos QR para brindar a los clientes comodidad y pedidos rápidos.",
    },
  },
  googleReviewGuideModal: {
    title: "¿Cómo agregar un enlace de reseña de Google a tu menú?",
    step: "Paso {step}",
    description:
      "Crea un enlace de reseña de Google para tu restaurante y agrégalo a tu menú. Así tus clientes podrán dejar una reseña de tu restaurante en Google.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Encuentra tu restaurante en Google Maps",
      step2: "2. Haz clic en 'Escribir una reseña'",
      step3:
        "3. Copia el enlace de la barra de direcciones y pégalo en el campo 'Enlace de reseña de Google' en la pestaña 'Restaurante' del editor de menú",
    },
    googleDashboard: {
      name: "Panel de Google My Business",
      step1: "Ve al panel de Google My Business",
      step2:
        "Si tienes varias ubicaciones, selecciona la ubicación a la que deseas agregar un enlace de reseña.",
      step3: "Haz clic en 'Inicio' en el menú de la izquierda",
      step4: "Haz clic en 'Obtener más reseñas'",
      step5: "Copia el enlace de la barra de direcciones. ",
      step6:
        "Pega el enlace en el campo 'Enlace de reseña de Google' en la pestaña 'Restaurante' del editor de menú",
    },
    ready: "¡Listo!",
  },
  socialMediaForm: {
    title: "Redes sociales",
    facebookPlaceholder: "Enlace de Facebook",
    instagramPlaceholder: "Enlace de Instagram",
    googlePlaceholder: "Enlace de reseña de Google",
    save: "Guardar",
    description:
      "Agrega enlaces a tus redes sociales para aumentar el alcance de tu restaurante.",
    updatedToastTitle: "Enlaces de redes sociales actualizados",
    updatedToastDescription:
      "Tus enlaces de redes sociales se han actualizado correctamente",
  },
  toastCommon: {
    errorTitle: "Error",
    errorDescription: "Algo salió mal",
  },
  menuPrintCreator: {
    title: "Creador de tarjeta de código QR",
    socialMediaLabel: "Redes sociales",
    socialMediaDescription:
      "Agrega tus cuentas de redes sociales a tu menú para aumentar tus seguidores.",
    instagramHandlePlaceholder: "Usuario de Instagram",
    facebookHandlePlaceholder: "Usuario de Facebook",
    wifiPasswordLabel: "Contraseña de Wi-Fi",
    wifiPasswordDescription:
      "Si tienes una contraseña de Wi-Fi, agrégala a tu menú para facilitar la conexión de tus clientes.",
    wifiPasswordPlaceholder: "Tu contraseña de Wi-Fi",
    restaurantNameLabel: "Agregar nombre del restaurante",
    qrCodeEnabledLabel: "Incluir logo en el código QR",
  },
  billing: {
    heading: "Facturación",
    description:
      "Gestiona tu información de facturación y plan de suscripción.",
    cancel: "Cancelar",
    areYouSureYouWantToCancelSubscription:
      "¿Estás seguro de que quieres cancelar tu suscripción?",
    sadToSeeYouGo:
      "Estamos tristes de verte partir :(, si tienes algún comentario que pueda ayudarnos a mejorar, escríbenos a: support@restoriaqr.com",
    continue: "Continuar",
    plan: "Plan",
    trialDaysRemaining: "Prueba de {{days}} días",
    currentPeriod: "Período Actual",
    nextBillingDate: "Próxima Fecha de Facturación",
    startedAt: "Miembro Desde",
    viewPlans: "Ver Planes",
    scheduleCancellation: "Programar Cancelación",
    confirmCancellation: "Confirmar Cancelación",
    scheduling: "Programando...",
    cancellationNote:
      "Tu suscripción permanecerá activa hasta el final del período de facturación actual.",
    cancellationScheduled: "Cancelación Programada",
    cancellationScheduledTitle: "Cancelación Programada",
    cancellationScheduledMessage:
      "Tu suscripción está programada para cancelarse el {{date}}",
    subscriptionPlan: "Plan de suscripción",
    subscriptionDescription:
      "Menú en línea y código QR para que tus clientes escaneen.",
    youAreCurrentlyOn: {
      firstPart: "Tu plan: ",
      premium: "premium",
      free: "gratuito",
    },
    customerPortal: {
      goTo: "Ve a tu portal de cliente para gestionar tu suscripción.",
      description:
        "Ver historial de pagos, descargar facturas y gestionar suscripciones y métodos de pago.",
      title: "Portal de cliente",
    },
  },
  contactUsCard: {
    title: `Proporciónanos tu menú actual y nos encargaremos de todo: desde el diseño y la integración hasta la configuración.`,
    subtitle:
      "Nuestro equipo está listo para ayudarte. Confía en nuestro servicio de creador de menú QR; haremos todo por ti, creando la experiencia de menú definitiva con integración QR perfecta y actualizaciones en tiempo real.",
    contactUs: "Contáctanos:",
  },
  affiliates: {
    title: "Afiliados",
    description: "Gestiona tu sistema de afiliados",
    comingSoon: "¡Próximamente!",
  },
  transactions: {
    heading: "Transacciones",
    description: "Ver tu historial de pagos y facturas.",
    paymentHistory: "Historial de Pagos",
    historyDescription: "Todos tus pagos y facturas de Paddle.",
    date: "Fecha",
    invoice: "Factura",
    product: "Producto",
    status: "Estado",
    amount: "Monto",
    noTransactions: "Aún no hay transacciones",
    noTransactionsDescription:
      "Tu historial de pagos aparecerá aquí una vez que realices una compra.",
  },
  notifications: {
    menuNotFound: "Menú no encontrado",
    subscriptionCancelled: "Suscripción cancelada",
    subscriptionCancelledDescription:
      "¡No dudes en darnos tu opinión sobre cómo podemos mejorar! support@restoriaqr.com",
    somethingWentWrong: "Algo salió mal.",
    tryAgainLater: "Inténtalo de nuevo más tarde.",
    dishSaved: "Plato guardado exitosamente",
    dishSavedDescription: "Tu plato ha sido actualizado",
  },
  footer: {
    description:
      "Crea hermosos menús digitales y códigos QR para tu restaurante. La forma moderna de mostrar tus ofertas.",
    product: "Producto",
    aboutUs: "Sobre nosotros",
    whatWeDo: "Lo que hacemos",
    contactUs: "Contáctanos",
    followUs: "Síguenos",
    legal: "Legal",
    privacyPolicy: "Política de privacidad",
    termsAndConditions: "Términos y condiciones",
    refundPolicy: "Política de reembolso",
    discordCommunity: "Comunidad de Discord",
    twitterPage: "Página de Twitter",
    ventures: "Miłosz Jankiewicz ventures.",
    allRightsReserved:
      "© {{year}} Restoria QR. Todos los derechos reservados.",
  },
  paymentSuccess: {
    title: "Pago exitoso",
    message: "¡Éxito! Tu pago está completo y todo está listo.",
    goToDashboard: "Ir al panel",
    poweredBy: "Desarrollado por",
  },
  restaurantProfile: {
    allCategories: "Todas las Categorías",
    noDishes: "No hay platos disponibles en esta categoría.",
    welcomeMessage:
      "¡Bienvenido a nuestro restaurante! Explora nuestro delicioso menú.",
  },
  dishDetails: {
    close: "Cerrar",
    nutritionalInfo: "Información nutricional",
    calories: "Calorías",
    protein: "Proteínas",
    carbs: "Carbohidratos",
    fat: "Grasas",
    weight: "Peso",
    ingredients: "Ingredientes",
    noAdditionalInfo: "No hay información adicional disponible",
  },
  legal: {
    general: {
      lastUpdated: "Última actualización: 4 de febrero de 2026",
      contactPhone: "Teléfono de contacto",
    },
    privacy: {
      title: "Política de Privacidad",
      intro: {
        title: "1. Introducción",
        content:
          "Bienvenido a Restoria QR. Estamos comprometidos a proteger su información personal.",
      },
      sections: {
        infoCollect: {
          title: "2. Información que Recopilamos",
          content:
            "Recopilamos información que usted nos proporciona directamente...",
        },
        howUse: {
          title: "3. Cómo Usamos su Información",
          content:
            "Usamos su información para proporcionar y mejorar nuestros servicios...",
        },
        payment: {
          title: "4. Procesamiento de Pagos",
          content:
            "Todas las transacciones de pago son procesadas por Paddle.com Market Limited...",
        },
        dataSharing: {
          title: "5. Compartir Datos",
          content:
            "Podemos compartir su información con proveedores de servicios...",
        },
        retention: {
          title: "6. Retención de Datos",
          content: "Conservamos su información personal el tiempo necesario...",
        },
        rights: {
          title: "7. Sus Derechos (RGPD)",
          content:
            "Si es residente del Espacio Económico Europeo, tiene derechos específicos...",
        },
        contact: {
          title: "13. Contáctenos",
          content:
            "Si tiene preguntas sobre esta Política de Privacidad, contáctenos.",
        },
      },
    },
    terms: {
      title: "Términos y Condiciones",
      intro: {
        title: "1. Aceptación de Términos",
        content:
          "Al acceder o usar Restoria QR, acepta estar sujeto a estos Términos...",
      },
      sections: {
        desc: {
          title: "2. Descripción del Servicio",
          content:
            "Restoria QR proporciona un sistema de gestión de menú digital...",
        },
        account: {
          title: "3. Registro de Cuenta",
          content:
            "Para usar el Servicio, debe proporcionar información precisa.",
        },
        payment: {
          title: "4. Suscripción y Pagos",
          content:
            "Todos los pagos son procesados por Paddle.com Market Limited.",
        },
        cancel: {
          title: "5. Cancelación y Reembolsos",
          content: "Puede cancelar su suscripción en cualquier momento.",
        },
        content: {
          title: "6. Contenido del Usuario",
          content: "Usted conserva todos los derechos del contenido que sube.",
        },
        termination: {
          title: "10. Terminación",
          content:
            "Podemos suspender su cuenta inmediatamente si viola estos Términos.",
        },
      },
    },
    refund: {
      title: "Política de Reembolso",
      intro: {
        title: "1. Descripción General",
        content:
          "En Restoria QR, queremos que esté completamente satisfecho. Todos los pagos son procesados por Paddle.",
      },
      sections: {
        trial: {
          title: "2. Período de Prueba Gratuito",
          content:
            "Ofrecemos una prueba gratuita de 7 días para el plan Starter.",
        },
        eligibility: {
          title: "3. Elegibilidad para Reembolso",
          content:
            "Ofrecemos una garantía de devolución de dinero de 14 días para nuevos suscriptores.",
        },
        request: {
          title: "4. Cómo Solicitar un Reembolso",
          content:
            "Contacte a nuestro equipo de soporte en support@restoriaqr.com.",
        },
        processing: {
          title: "5. Procesamiento de Reembolsos",
          content:
            "Los reembolsos se procesan a través de Paddle en 5-10 días hábiles.",
        },
      },
    },
  },
};

export default messages;
