import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "تسجيل الدخول",
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    submitButton: "تسجيل الدخول",
    forgotPasswordButton: "هل نسيت كلمة المرور؟",
    registerButton: "التسجيل",
  },
  register: {
    title: "التسجيل",
    submitButton: "التسجيل",
    loginButton: "تسجيل الدخول",
    checkYourEmailForConfirmation: "تحقق من بريدك الإلكتروني للتأكيد",
  },
  resetPassword: {
    title: "إعادة تعيين كلمة المرور",
    emailLabel: "البريد الإلكتروني",
    resetButton: "إعادة تعيين",
    checkYourEmailToReset: "تحقق من بريدك الإلكتروني لإعادة تعيين كلمة المرور",
    checkYourEmail: "تحقق من بريدك الإلكتروني",
    passwordChangedSuccesfully: "تم تغيير كلمة المرور بنجاح",
  },
  commonValidation: {
    required: "هذا الحقل مطلوب",
    email: "يجب أن يكون هذا الحقل عنوان بريد إلكتروني صالح",
    passwordConfirm: "يجب أن تتطابق كلمات المرور",
  },
  common: {
    emailLabel: "البريد الإلكتروني",
    passwordLabel: "كلمة المرور",
    passwordConfirmLabel: "تأكيد كلمة المرور",
    backButton: "رجوع",
    noTranslation: "لا توجد ترجمة",
    passwordSpecialCharacterValidation:
      "يجب أن تحتوي كلمة المرور على حرف خاص",
    passwordLengthValidation: "يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل",
    passwordUppercaseValidation: "يجب أن تحتوي كلمة المرور على حرف كبير",
    passwordLowercaseValidation: "يجب أن تحتوي كلمة المرور على حرف صغير",
    passwordConfirmationValidation: "يجب أن تتطابق كلمات المرور",
    confirmYourEmail: "أكد بريدك الإلكتروني",
  },
  dashboard: {
    title: "القائمة",
    headingText: "أنشئ وأدر قوائمك.",
    createMenu: "إنشاء قائمة",
    noMenusCreated: "لم يتم إنشاء قوائم",
    noMenusCreatedDescription: "لم تقم بإنشاء أي قوائم بعد",
  },
  dashboardSidenav: {
    menus: "القائمة",
    billing: "الفواتير",
    affiliates: "الشركاء",
    settings: "الإعدادات",
  },
  settingsPage: {
    headerDescription: "إدارة إعدادات حسابك",
  },
  createMenu: {
    header: "إنشاء",
    title: "أنشئ مطعمك",
  },
  editMenu: {
    header: "تحرير",
    title: "عدّل مطعمك",
  },
  menuOperations: {
    editMenu: "تحرير القائمة",
    deleteMenu: "حذف القائمة",
    areYouSureYouWantToDeleteThisMenu:
      "هل أنت متأكد من حذف هذه القائمة؟",
    itCannotBeUndone: "لا يمكن التراجع عن هذه العملية",
    cancel: "إلغاء",
    delete: "حذف",
    open: "فتح",
    menuDeleted: "تم حذف القائمة",
    menuDeletedDescription: "تم حذف قائمتك بنجاح",
  },
  addCategoryButton: {
    addCategory: "إضافة فئة",
    editCategory: "تحرير الفئة",
    edit: "تحرير",
  },
  addDishButton: {
    addDish: "إضافة طبق",
    editDish: "تحرير الطبق",
    edit: "تحرير",
  },
  categoryForm: {
    save: "حفظ",
  },
  deleteDishButton: {
    delete: "حذف",
    deleteDish: "حذف الطبق",
    areYouSureYouWantToDeleteThisDish:
      "هل أنت متأكد من حذف هذا الطبق؟",
    cancel: "إلغاء",
  },
  deleteVariantButton: {
    delete: "حذف",
    deleteVariant: "حذف الخيار",
    areYouSureYouWantToDeleteThisVariant:
      "هل أنت متأكد من حذف هذا الخيار؟",
    cancel: "إلغاء",
  },
  dishForm: {
    descriptionPlaceholder: "فطائر روسية مع بصل مقلي ولحم مقدد.",
    dishName: "اسم الطبق",
    dishDescription: "وصف الطبق",
    priceInPLN: "السعر (PLN)",
    dishPhoto: "صورة الطبق",
    categoryLabel: "الفئة",
    macronutrientsButton: "العناصر الغذائية الكبرى",
    calories: "السعرات الحرارية",
    protein: "البروتين (غ)",
    carbs: "الكربوهيدرات (غ)",
    fat: "الدهون (غ)",
    weight: "الوزن (غ)",
    macronutrientsDescription:
      "هذه الحقول اختيارية. سيقدرها عملاؤك!",
    tagsLabel: "الوسوم",
  },
  menuForm: {
    save: "حفظ",
    menuLogoImage: "شعار المطعم",
    backgroundImage: "صورة خلفية المطعم",
    nameOfRestaurant: "اسم المطعم",
    city: "المدينة",
    streetAndNumber: "الشارع والرقم",
    phoneNumber: "رقم الهاتف",
  },
  userAccountNav: {
    dashboard: "لوحة التحكم",
    settings: "الإعدادات",
    billing: "الفواتير",
    logout: "تسجيل الخروج",
  },
  navbar: {
    login: "تسجيل الدخول",
    home: "الرئيسية",
    dashboard: "لوحة التحكم",
  },
  menuCreator: {
    changeLanguage: "تغيير اللغة",
    noDishes: "لا توجد أطباق",
    noDishesDescription:
      "لم تقم بإنشاء أي أطباق لهذه الفئة بعد.",
    AddDishesToCategory: "إضافة أطباق إلى الفئة",
    noCategory: "لا توجد فئة",
    dishesList: "قائمة الأطباق",
    categoryNotTranslated: "الفئة غير مترجمة",
    dishNotTranslated:
      "الطبق غير مترجم. يرجى إضافة ترجمات لجميع اللغات قبل نشر القائمة.",
    variantsNotTranslated: "أحد الخيارات غير مترجم",
    variantNotTranslated: "الخيار غير مترجم",
    variants: "الخيارات",
  },
  menuPdfGenerator: {
    menu: "القائمة",
    generatePDFToPrint: "إنشاء PDF للطباعة",
  },
  languageSelector: {
    saved: "تم الحفظ",
    changesSaved: "تم حفظ التغييرات",
    save: "حفظ",
  },
  sidebar: {
    menu: "القائمة",
    restaurant: "المطعم",
    QRMenu: "قائمة QR",
    edit: "تحرير",
  },
  restaurantDashboard: {
    menuNotFound: "لم يتم العثور على القائمة",
    restaurant: "المطعم",
    publish: "نشر",
    unpublish: "إلغاء النشر",
    manageMenu: "إدارة القائمة",
    settings: "الإعدادات",
    availableLanguages: "اللغات المتاحة للقائمة:",
    yourQRCode: "رمز الاستجابة السريعة الخاص بك",
    menuPreview: "معاينة القائمة",

    menuPublished: "منشور",
    menuNotPublished: "غير منشور",
    defaultLanguage: "اللغة الافتراضية للقائمة",
    upgradeAccount: "اشترك في خطة لتفعيل قائمتك",
    menuUnpublishedNotification: "تم إلغاء نشر القائمة",
    menuUnpublishedNotificationDescription:
      "تم إلغاء نشر قائمتك. لن يتمكن المستخدمون من رؤية قائمتك.",
    menuPublishedNotification: "تم نشر القائمة",
    menuPublishedNotificationDescription:
      "تم نشر قائمتك. سيتمكن المستخدمون من رؤية قائمتك.",
  },
  languageToggle: {
    toggleLanguage: "تغيير اللغة",
  },
  imageUploadInput: {
    restore: "استعادة",
  },
  cropImageModal: {
    adjustImage: "ضبط الصورة",
    close: "إغلاق",
  },
  colorModeToggle: {
    toggleTheme: "تغيير السمة",
    light: "فاتح",
    dark: "داكن",
    system: "النظام",
  },
  landingPage: {
    backgroundAlt: "صورة خلفية الصفحة الرئيسية",
    section1: {
      header: "قائمة إلكترونية",
      headerHighlight: "مبتكرة",
      headerSuffix: "لمطعمك",
      description:
        "أنشئ وخصص القوائم الإلكترونية واحصل على رموز QR الخاصة بك لتوفير الراحة والطلب السريع للعملاء",
      getStarted: "ابدأ",
      learnMore: "معرفة المزيد",
      featuredOn: "مميز في",
      productHunt: "Product Hunt",
      heroImageAlt: "الصورة الرئيسية",
      credit: "صنع بواسطة",
    },
    section2: {
      showcaseAlt: "صورة العرض",
      featuresTitle: "ميزاتنا القوية...",
      restaurantSuccess: "نجاح مطعمك!",
      discoverWhy:
        "اكتشف لماذا مشروعنا هو الحل الأمثل لمطعمك",
      createCustomize: "إنشاء وتخصيص",
      onlineMenus: "القوائم الإلكترونية",
      onlineMenusDescription:
        "أنشئ قوائم إلكترونية جذابة في بضع خطوات سهلة. خصصها حسب أسلوبك والتغييرات الموسمية للقائمة، دون الحاجة إلى معرفة تقنية.",
      generateQR: "إنشاء",
      qrCodes: "رموز QR",
      streamlinedOrders: "للطلبات المبسطة",
      qrCodesDescription:
        "أنشئ رموز QR فريدة تسمح لعملائك بمسح القائمة وتقديم الطلبات بدون تلامس. هذا يسرع الخدمة ويعزز السلامة.",
      easyMenu: "إدارة سهلة للقائمة",
      priceManagement: "والأسعار",
      menuPriceManagementDescription:
        "تحكم في قائمتك وأسعارك من أي مكان. حدّثها في الوقت الفعلي، استجابةً لتغيرات السوق والموسمية.",
      manageOnlineOrders: "إدارة الطلبات عبر الإنترنت",
      manageOnlineOrdersDescription:
        "من خلال جمع البيانات عن الطلبات وتفضيلات العملاء، يمكنك تخصيص القوائم والعروض الترويجية والخدمات حسب احتياجاتهم، مما يؤدي إلى الولاء والأرباح.",
      enhanceCustomerService: "تحسين خدمة العملاء",
      enhanceCustomerServiceDescription:
        "حسّن جودة الخدمة بقائمة إلكترونية أسهل وأكثر سهولة. يحصل عملاؤك على وصول أسرع وأكثر تخصيصًا للأطباق.",
      showcaseMobileAlt: "صورة العرض للهاتف المحمول",
    },
    section3: {
      pricingTitle: "خطط الأسعار",
      planPro: "الخطة الاحترافية",
      oneMonthFree: "(شهر تجريبي مجاني)",
      enterprise: "المؤسسات",
      contactUs: "(اتصل بنا)",
    },
    pricing: {
      toggle: {
        monthly: "شهري",
        annually: "سنوي",
      },
      standard: {
        name: "قياسي",
        description: "ابتكر تجربة تناول الطعام الخاصة بك بقوائم إلكترونية.",
        feature1: "إنشاء قائمة لمطعمك",
        feature2: "عرض العناصر الغذائية الكبرى والمواد المسببة للحساسية والمزيد",
        feature3: "ترجمات القائمة",
      },
      enterprise: {
        name: "المؤسسات",
        price: "اتصل بنا",
        yearlyPrice: "اتصل بنا",
        description:
          "أدر جميع المطاعم بميزاتنا القوية وتكاملاتنا.",
        feature1: "نطاق مخصص",
        feature2: "علامة تجارية مخصصة",
        feature3: "دعم على مدار الساعة",
        extraBenefits: "كل شيء في الخطة المجانية، بالإضافة إلى",
      },
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "تم الحفظ",
    changeSavedDescription: "تم حفظ التغييرات",
    save: "حفظ",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    goBack: "العودة إلى الصفحة الرئيسية",
  },
  errorPage: {
    title: "حدث خطأ",
    description: "نعتذر! إذا استمرت المشكلة، يرجى الاتصال بنا على",
    tryAgain: "حاول مرة أخرى",
    goBack: "العودة إلى الصفحة الرئيسية",
  },
  tags: {
    keto: "كيتو",
    vegan: "نباتي",
    vegetarian: "نباتي",
    glutenFree: "خالٍ من الغلوتين",
    lactoseFree: "خالٍ من اللاكتوز",
    lowCarb: "منخفض الكربوهيدرات",
    highProtein: "عالي البروتين",
    lowFat: "منخفض الدهون",
    highFiber: "عالي الألياف",
    sugarFree: "خالٍ من السكر",
    organic: "عضوي",
  },
  dishVariantForm: {
    variantName: "اسم الخيار",
    variantDescription: "وصف الخيار",
    priceInPLN: "السعر (PLN)",
    variantNamePlaceholder: "وجبة كومبو",
    variantDescriptionPlaceholder: "تتضمن وجبة الكومبو بطاطس مقلية ومشروب.",
  },
  addDishVariantButton: {
    edit: "تحرير",
    addVariant: "إضافة خيار",
    editVariant: "تحرير الخيار",
  },
  globalMetadata: {
    title: "قائمة إلكترونية لمطعمك",
    description:
      "أنشئ وخصص القوائم الإلكترونية وأنشئ رموز QR الخاصة بك لتوفير الراحة والطلب السريع للعملاء.",
    keywords:
      "قائمة، مطعم، إلكتروني، QR، طلبات، طعام، مطاعم، تناول الطعام",
    category: "مطعم",
    openGraph: {
      title: "قائمة إلكترونية لمطعمك",
      description:
        "أنشئ وخصص القوائم الإلكترونية وأنشئ رموز QR الخاصة بك لتوفير الراحة والطلب السريع للعملاء.",
      type: "website",
      url: "https://www.feastqr.com/",
      image: "https://www.feastqr.com/og-image.png",
      siteName: "FeastQR - أنشئ قائمتك الإلكترونية",
      locale: "ar_SA",
    },
    twitter: {
      title: "قائمة إلكترونية لمطعمك",
      description:
        "أنشئ وخصص القوائم الإلكترونية وأنشئ رموز QR الخاصة بك لتوفير الراحة والطلب السريع للعملاء.",
    },
  },
  googleReviewGuideModal: {
    title: "كيفية إضافة رابط مراجعة Google إلى قائمتك؟",
    step: "الخطوة {step}",
    description:
      "أنشئ رابط مراجعة Google لمطعمك وأضفه إلى قائمتك. بهذه الطريقة يمكن لعملائك ترك مراجعة لمطعمك في Google.",
    googleMaps: {
      name: "خرائط Google",
      step1: "1. ابحث عن مطعمك في خرائط Google",
      step2: "2. انقر على 'كتابة مراجعة'",
      step3:
        "3. انسخ الرابط من شريط العناوين والصقه في حقل 'رابط مراجعة Google' في علامة التبويب 'المطعم' من محرر القائمة",
    },
    googleDashboard: {
      name: "لوحة تحكم Google My Business",
      step1: "انتقل إلى لوحة تحكم Google My Business",
      step2:
        "إذا كان لديك مواقع متعددة، حدد الموقع الذي تريد إضافة رابط مراجعة له.",
      step3: "انقر على 'الصفحة الرئيسية' في القائمة اليسرى",
      step4: "انقر على 'الحصول على المزيد من المراجعات'",
      step5: "انسخ الرابط من شريط العناوين. ",
      step6:
        "الصق الرابط في حقل 'رابط مراجعة Google' في علامة التبويب 'المطعم' من محرر القائمة",
    },
    ready: "جاهز!",
  },
  socialMediaForm: {
    title: "وسائل التواصل الاجتماعي",
    facebookPlaceholder: "رابط Facebook",
    instagramPlaceholder: "رابط Instagram",
    googlePlaceholder: "رابط مراجعة Google",
    save: "حفظ",
    description:
      "أضف روابط إلى وسائل التواصل الاجتماعي الخاصة بك لزيادة وصول مطعمك.",
    updatedToastTitle: "تم تحديث روابط وسائل التواصل الاجتماعي",
    updatedToastDescription:
      "تم تحديث روابط وسائل التواصل الاجتماعي بنجاح",
  },
  toastCommon: {
    errorTitle: "خطأ",
    errorDescription: "حدث خطأ ما",
  },
  menuPrintCreator: {
    title: "منشئ بطاقة رمز QR",
    socialMediaLabel: "وسائل التواصل الاجتماعي",
    socialMediaDescription:
      "أضف حسابات وسائل التواصل الاجتماعي الخاصة بك إلى قائمتك لزيادة متابعيك.",
    instagramHandlePlaceholder: "حساب Instagram",
    facebookHandlePlaceholder: "حساب Facebook",
    wifiPasswordLabel: "كلمة مرور Wi-Fi",
    wifiPasswordDescription:
      "إذا كان لديك كلمة مرور Wi-Fi، أضفها إلى قائمتك لتسهيل اتصال عملائك.",
    wifiPasswordPlaceholder: "كلمة مرور Wi-Fi الخاصة بك",
    restaurantNameLabel: "إضافة اسم المطعم",
    qrCodeEnabledLabel: "تضمين الشعار في رمز QR",
  },
  billing: {
    heading: "الفواتير",
    description: "إدارة معلومات الفواتير وخطة الاشتراك الخاصة بك.",
    cancel: "إلغاء",
    areYouSureYouWantToCancelSubscription:
      "هل أنت متأكد من إلغاء اشتراكك؟",
    sadToSeeYouGo:
      "نحن حزينون على رحيلك :(، إذا كان لديك أي ملاحظات يمكن أن تساعدنا على التحسين، يرجى الكتابة إلينا على: support@feastqr.com",
    continue: "متابعة",
    subscriptionPlan: "خطة الاشتراك",
    subscriptionDescription:
      "قائمة إلكترونية ورمز QR لعملائك لمسحه ضوئيًا.",
    youAreCurrentlyOn: {
      firstPart: "خطتك: ",
      premium: "مميزة",
      free: "مجانية",
    },
    customerPortal: {
      goTo: "انتقل إلى بوابة العملاء الخاصة بك لإدارة اشتراكك.",
      description:
        "عرض سجل الدفع، تنزيل الفواتير، وإدارة الاشتراكات وطرق الدفع.",
      title: "بوابة العملاء",
    },
  },
  contactUsCard: {
    title: `زودنا بقائمتك الحالية، وسنتولى كل شيء—من التصميم والدمج إلى الإعداد.`,
    subtitle:
      "فريقنا جاهز لمساعدتك. ثق في خدمة منشئ قائمة QR الخاصة بنا؛ سنفعل كل شيء من أجلك، ونصنع تجربة القائمة المثالية مع دمج QR السلس والتحديثات في الوقت الفعلي.",
    contactUs: "اتصل بنا:",
  },
  affiliates: {
    title: "الشركاء",
    description: "إدارة نظام الشراكة الخاص بك",
    comingSoon: "قريبًا!",
  },
  notifications: {
    menuNotFound: "لم يتم العثور على القائمة",
    subscriptionCancelled: "تم إلغاء الاشتراك",
    subscriptionCancelledDescription:
      "لا تتردد في إعطائنا ملاحظاتك حول كيفية التحسين! support@feastqr.com",
    somethingWentWrong: "حدث خطأ ما.",
    tryAgainLater: "حاول مرة أخرى لاحقًا.",
  },
  footer: {
    aboutUs: "من نحن",
    whatWeDo: "ما نفعله",
    contactUs: "اتصل بنا",
    followUs: "تابعنا",
    legal: "قانوني",
    privacyPolicy: "سياسة الخصوصية",
    termsAndConditions: "الشروط والأحكام",
    refundPolicy: "سياسة الاسترداد",
    discordCommunity: "مجتمع Discord",
    twitterPage: "صفحة Twitter",
    ventures: "Miłosz Jankiewicz ventures.",
  },
};

export default messages;
