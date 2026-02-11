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
    passwordSpecialCharacterValidation: "يجب أن تحتوي كلمة المرور على حرف خاص",
    passwordLengthValidation: "يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل",
    passwordUppercaseValidation: "يجب أن تحتوي كلمة المرور على حرف كبير",
    passwordLowercaseValidation: "يجب أن تحتوي كلمة المرور على حرف صغير",
    passwordConfirmationValidation: "يجب أن تتطابق كلمات المرور",
    confirmYourEmail: "أكد بريدك الإلكتروني",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "المطاعم",
    headingText: "أنشئ وأدر مطاعمك.",
    createMenu: "إنشاء مطعم",
    noMenusCreated: "لم يتم إنشاء مطاعم",
    noMenusCreatedDescription: "لم تقم بإنشاء أي مطاعم بعد",
    restaurantsUsed: "مطاعم",
    upgradePlan: "ترقية الخطة",
    subscribeToPlan: "اشترك في خطة",
    limitReached:
      "لقد وصلت إلى الحد الأقصى لمطاعم خطتك. قم بالترقية لإنشاء المزيد.",
    noSubscription: "تحتاج إلى اشتراك نشط لإنشاء مطاعم. يرجى الاشتراك في خطة.",
  },
  menuCard: {
    published: "منشور",
    notPublished: "غير منشور",
  },
  dashboardSidenav: {
    menus: "المطاعم",
    billing: "الفواتير",
    transactions: "المعاملات",
    affiliates: "الشركاء",
    settings: "الإعدادات",
  },
  settingsPage: {
    headerDescription: "إدارة إعدادات حسابك",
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
    areYouSureYouWantToDeleteThisMenu: "هل أنت متأكد من حذف هذه القائمة؟",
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
    isVisible: "مرئي في القائمة",
    save: "حفظ",
  },
  deleteDishButton: {
    delete: "حذف",
    deleteDish: "حذف الطبق",
    areYouSureYouWantToDeleteThisDish: "هل أنت متأكد من حذف هذا الطبق؟",
    cancel: "إلغاء",
  },
  deleteVariantButton: {
    delete: "حذف",
    deleteVariant: "حذف الخيار",
    areYouSureYouWantToDeleteThisVariant: "هل أنت متأكد من حذف هذا الخيار؟",
    cancel: "إلغاء",
  },
  dishForm: {
    descriptionPlaceholder: "فطائر روسية مع بصل مقلي ولحم مقدد.",
    dishName: "اسم الطبق",
    dishDescription: "وصف الطبق",
    priceInPLN: "السعر",
    dishPhoto: "صورة الطبق",
    categoryLabel: "الفئة",
    macronutrientsButton: "العناصر الغذائية الكبرى",
    calories: "السعرات الحرارية",
    protein: "البروتين (غ)",
    carbs: "الكربوهيدرات (غ)",
    fat: "الدهون (غ)",
    weight: "الوزن (غ)",
    macronutrientsDescription: "هذه الحقول اختيارية. سيقدرها عملاؤك!",
    ingredientsLabel: "المكونات",
    ingredientsPlaceholder: "اكتب لإضافة المكونات...",
    addIngredient: "إضافة",
    isVisible: "مرئي في القائمة",
  },
  menuForm: {
    save: "حفظ",
    menuLogoImage: "شعار المطعم",
    backgroundImage: "صورة خلفية المطعم",
    nameOfRestaurant: "اسم المطعم",
    city: "المدينة",
    streetAndNumber: "الشارع والرقم",
    phoneNumber: "رقم الهاتف",
    currencySymbol: "رمز العملة",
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
    features: "المميزات",
    pricing: "الأسعار",
    faqs: "الأسئلة الشائعة",
    contact: "اتصل بنا",
  },
  menuCreator: {
    changeLanguage: "تغيير اللغة",
    noDishes: "لا توجد أطباق",
    noDishesDescription: "لم تقم بإنشاء أي أطباق لهذه الفئة بعد.",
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
    restaurantMenu: "قائمة المطعم",
    overview: "نظرة عامة",
    menuEditor: "محرر القائمة",
    settings: "الإعدادات",
    backToDashboard: "العودة للوحة التحكم",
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
    viewQRCode: "عرض رمز QR",
    scanQRCode: "امسح رمز QR لعرض القائمة",
    linkCopied: "تم نسخ الرابط!",
    linkCopiedDesc: "تم نسخ رابط القائمة إلى الحافظة",
    copyLink: "نسخ الرابط",
    qrDownloaded: "تم تحميل QR!",
    qrDownloadedDesc: "تم حفظ رمز QR كصورة PNG",
    downloadQR: "تحميل رمز QR",
    viewLiveMenu: "عرض القائمة المباشرة",
    editDishes: "تعديل الأطباق والفئات",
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
      discoverWhy: "اكتشف لماذا مشروعنا هو الحل الأمثل لمطعمك",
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
        feature2:
          "عرض العناصر الغذائية الكبرى والمواد المسببة للحساسية والمزيد",
        feature3: "ترجمات القائمة",
      },
      enterprise: {
        name: "المؤسسات",
        price: "اتصل بنا",
        yearlyPrice: "اتصل بنا",
        description: "أدر جميع المطاعم بميزاتنا القوية وتكاملاتنا.",
        feature1: "نطاق مخصص",
        feature2: "علامة تجارية مخصصة",
        feature3: "دعم على مدار الساعة",
        extraBenefits: "كل شيء في الخطة المجانية، بالإضافة إلى",
      },
    },
    // محتوى الصفحة الرئيسية الجديد
    hero: {
      title: "قوائم QR عصرية",
      titleHighlight: "للمطاعم",
      subtitle:
        "دعم متعدد اللغات. صفر تكاليف طباعة. تحديثات فورية. أنشئ قائمة يمسحها عملاؤك، يقرؤونها بلغتهم، ويحبونها.",
      saveMoney: "وفر المال",
      noPrintingCosts: "لا مزيد من تكاليف الطباعة",
      updateInstantly: "تحديث فوري",
      changePricesSeconds: "غيّر الأسعار والأصناف في ثوانٍ",
      excellentOn: "ممتاز على",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "ابدأ في 4 خطوات بسيطة",
      step1: "أضف مطعمك",
      step2: "ابنِ قائمتك",
      step3: "اطبع رمز QR",
      step4: "العملاء يمسحون ويطلبون",
    },
    features: {
      tagline: "لماذا Restoria QR",
      title: "وفر الوقت، وفر المال،",
      titleHighlight: "الوصول للجميع",
      subtitle: "ثلاث ميزات قوية تساعد المطاعم على النمو بذكاء.",
      multiLanguage: {
        title: "قوائم",
        titleSuffix: "متعددة اللغات",
        description:
          "قدم قائمتك بـ 10 لغات: العربية، الإنجليزية، الفرنسية، الإسبانية، الألمانية، الإيطالية، البرتغالية، البولندية، الهولندية واليونانية. السياح والمحليون يمكنهم قراءة قائمتك بلغتهم.",
      },
      zeroPrinting: {
        title: "صفر",
        titleSuffix: "تكاليف طباعة",
        description:
          "توقف عن إعادة طباعة القوائم كلما تغيرت الأسعار. حدّث قائمتك الرقمية مرة واحدة ويرى كل عميل النسخة الأحدث فوراً.",
      },
      instantUpdates: {
        title: "تحديثات",
        titleSuffix: "فورية للقائمة",
        description:
          "غيّر طبقاً، حدّث سعراً، أو أضف صورة — يستغرق ثوانٍ. العملاء الذين يمسحون رمز QR يرون دائماً أحدث قائمة.",
      },
    },
    showcase: {
      tagline: "لأصحاب المطاعم",
      title: "أدر مطعمك بذكاء أكبر",
      description:
        "توقف عن إهدار المال على القوائم المطبوعة التي تصبح قديمة. مع Restoria QR، تحدّث قائمتك مرة واحدة ويرى كل عميل النسخة الأحدث — بدون إعادة طباعة.",
      feature1: "حدّث الأسعار والأصناف فوراً",
      feature2: "تخلص من تكاليف الطباعة للأبد",
      feature3: "10 لغات",
      feature4: "بدون تطبيق - يعمل على أي هاتف",
    },
    newPricing: {
      tagline: "خطط الأسعار",
      title: "بسيطة، شفافة",
      titleHighlight: "الأسعار",
      subtitle:
        "اختر الخطة التي تناسب مطعمك. جميع الخطط تشمل الفوترة السنوية بدون رسوم مخفية.",
      discount: "-30%",
      mostPopular: "الأكثر شعبية",
      paymentNote:
        "الدفع عبر التحويل البنكي. احصل على وصول فوري لحسابك مع شروط دفع مرنة لمدة 24 ساعة.",
      monthly: "شهري",
      yearly: "سنوي",
      perMonth: "/شهر",
      savePercent: "وفر 29%",
      tax: "السعر الصافي",
      starter: {
        name: "المبتدئ",
        subtitle: "مطعم واحد",
        originalPrice: "$99",
        price: "$69",
        monthlyPrice: "$8",
        period: "/سنة",
        description: "مثالي للمطاعم ذات الموقع الواحد",
        feature1: "إدارة مطعم واحد",
        feature2: "قائمة QR رقمية مع تحديثات فورية",
        feature3: "دعم متعدد اللغات (10 لغات)",
        feature4: "فئات القائمة وأنواع الأطباق",
        feature5: "معلومات غذائية وعلامات الحمية",
        feature6: "إنشاء رموز QR ورابط قائمة فريد",
        feature7: "نشر/إلغاء نشر القوائم في أي وقت",
        buttonText: "ابدأ تجربة 7 أيام مجانية",
        buttonTextMonthly: "ابدأ تجربة 7 أيام مجانية",
      },
      pro: {
        name: "احترافي",
        subtitle: "حتى 3 مطاعم",
        originalPrice: "$271",
        price: "$190",
        monthlyPrice: "$22",
        period: "/سنة",
        description: "الأفضل لمجموعات المطاعم النامية",
        feature1: "إدارة حتى 3 مطاعم",
        feature2: "جميع ميزات المبتدئ لكل مطعم",
        feature3: "لوحة تحكم متعددة المطاعم",
        feature4: "دعم تأهيل مخصص",
        feature5: "قوائم متعددة اللغات لكل مطعم",
        feature6: "إنشاء رمز QR لكل موقع",
        feature7: "دعم عملاء ذو أولوية",
        buttonText: "اختر الاحترافي",
      },
      business: {
        name: "الأعمال",
        subtitle: "أكثر من 3 مطاعم",
        price: "مخصص",
        period: "/سنة",
        description: "مثالي للفرنشايز والمجموعات الكبيرة",
        feature1: "إدارة 3+ مطاعم",
        feature2: "جميع ميزات الاحترافي",
        feature3: "تسعير مرن لكل مطعم",
        feature4: "تأهيل مخصص ودعم ذو أولوية",
        feature5: "قوائم متعددة اللغات لجميع المواقع",
        feature6: "إدارة حساب مخصصة",
        feature7: "مثالي للفرنشايز",
        buttonText: "اتصل بالمبيعات",
      },
    },
    faqs: {
      tagline: "لديك أسئلة؟",
      title: "الأسئلة",
      titleHighlight: "الشائعة",
      subtitle: "كل ما تحتاج معرفته عن Restoria QR والقوائم الرقمية",
      q1: {
        question: "كيف يوفر لي Restoria QR المال؟",
        answer:
          "مع Restoria QR، لن تحتاج أبداً لإعادة طباعة القوائم. كلما غيرت سعراً، أضفت طبقاً، أو حدثت عروضك، تتحدث قائمتك الرقمية فوراً — بدون تكلفة إضافية. اطبع مرة واحدة (فقط رمز QR) وانتهيت للأبد.",
      },
      q2: {
        question: "ما اللغات التي يدعمها Restoria QR؟",
        answer:
          "يدعم Restoria QR 10 لغات: العربية، الإنجليزية، الفرنسية، الإسبانية، الألمانية، الإيطالية، البرتغالية، البولندية، الهولندية واليونانية. عملاؤك ببساطة ينقرون للتبديل بين اللغات — مثالي للمناطق السياحية.",
      },
      q3: {
        question: "ما مدى سرعة تحديث قائمتي؟",
        answer:
          "فوراً. غيّر سعراً، علّم صنفاً كنفذ، أو أضف طبقاً جديداً — يستغرق ثوانٍ فقط. بمجرد الحفظ، يرى كل عميل يمسح رمز QR القائمة المحدثة فوراً.",
      },
      q4: {
        question: "هل يحتاج عملائي لتحميل تطبيق؟",
        answer:
          "لا. العملاء ببساطة يمسحون رمز QR بكاميرا هاتفهم، وتفتح قائمتك مباشرة في المتصفح. بدون تحميلات، بدون تسجيل — فقط تجربة فورية وسلسة.",
      },
      q5: {
        question: "هل هناك خطة مجانية للبدء؟",
        answer:
          "نعم! خطة المبتدئ المجانية تتيح لك إنشاء قائمة أساسية بحد أقصى 10 أصناف ورمز QR واحد. إنها الطريقة المثالية لتجربة Restoria QR قبل الترقية.",
      },
      q6: {
        question: "هل يمكنني إضافة صور لأصناف القائمة؟",
        answer:
          "بالتأكيد. ارفع صوراً لأي صنف في القائمة لجعل أطباقك تبدو شهية. الصور عالية الجودة تساعد العملاء على اتخاذ قرارات أسرع.",
      },
    },
    cta: {
      title: "سنحول قائمتك إلى قائمة رقمية",
      subtitle:
        "لديك قائمة ورقية أو كتاب قوائم؟ أرسلها إلينا عبر البريد الإلكتروني وسيقوم فريقنا بتحويلها إلى قائمة رقمية جميلة — جاهزة لرموز QR والتحديثات الفورية.",
      contactUs: "اتصل بنا",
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
    priceInPLN: "السعر",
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
    keywords: "قائمة، مطعم، إلكتروني، QR، طلبات، طعام، مطاعم، تناول الطعام",
    category: "مطعم",
    openGraph: {
      title: "قائمة إلكترونية لمطعمك",
      description:
        "أنشئ وخصص القوائم الإلكترونية وأنشئ رموز QR الخاصة بك لتوفير الراحة والطلب السريع للعملاء.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - أنشئ قائمتك الإلكترونية",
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
    updatedToastDescription: "تم تحديث روابط وسائل التواصل الاجتماعي بنجاح",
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
    areYouSureYouWantToCancelSubscription: "هل أنت متأكد من إلغاء اشتراكك؟",
    sadToSeeYouGo:
      "نحن حزينون على رحيلك :(، إذا كان لديك أي ملاحظات يمكن أن تساعدنا على التحسين، يرجى الكتابة إلينا على: support@restoriaqr.com",
    continue: "متابعة",
    plan: "الخطة",
    trialDaysRemaining: "فترة تجريبية {{days}} يوم",
    currentPeriod: "الفترة الحالية",
    nextBillingDate: "تاريخ الفاتورة التالية",
    startedAt: "عضو منذ",
    viewPlans: "عرض الخطط",
    scheduleCancellation: "جدولة الإلغاء",
    confirmCancellation: "تأكيد الإلغاء",
    scheduling: "جاري الجدولة...",
    cancellationNote: "سيظل اشتراكك نشطًا حتى نهاية فترة الفوترة الحالية.",
    cancellationScheduled: "تم جدولة الإلغاء",
    cancellationScheduledTitle: "تم جدولة الإلغاء",
    cancellationScheduledMessage: "سيتم إلغاء اشتراكك في {{date}}",
    subscriptionPlan: "خطة الاشتراك",
    subscriptionDescription: "قائمة إلكترونية ورمز QR لعملائك لمسحه ضوئيًا.",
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
  transactions: {
    heading: "المعاملات",
    description: "عرض سجل المدفوعات والفواتير.",
    paymentHistory: "سجل المدفوعات",
    historyDescription: "جميع مدفوعاتك وفواتيرك من Paddle.",
    date: "التاريخ",
    invoice: "الفاتورة",
    product: "المنتج",
    status: "الحالة",
    amount: "المبلغ",
    noTransactions: "لا توجد معاملات بعد",
    noTransactionsDescription: "سيظهر سجل المدفوعات هنا بعد إجراء عملية شراء.",
  },
  notifications: {
    menuNotFound: "لم يتم العثور على القائمة",
    subscriptionCancelled: "تم إلغاء الاشتراك",
    subscriptionCancelledDescription:
      "لا تتردد في إعطائنا ملاحظاتك حول كيفية التحسين! support@restoriaqr.com",
    somethingWentWrong: "حدث خطأ ما.",
    tryAgainLater: "حاول مرة أخرى لاحقًا.",
    dishSaved: "تم حفظ الطبق بنجاح",
    dishSavedDescription: "تم تحديث طبقك",
  },
  footer: {
    description:
      "أنشئ قوائم رقمية جميلة ورموز QR لمطعمك. الطريقة العصرية لعرض عروضك.",
    product: "المنتج",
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
    allRightsReserved: "© {{year}} Restoria QR. جميع الحقوق محفوظة.",
  },
  paymentSuccess: {
    title: "تمت عملية الدفع بنجاح",
    message: "تهانينا! تمت عملية الدفع بنجاح وأصبح كل شيء جاهزاً.",
    goToDashboard: "الذهاب إلى لوحة التحكم",
    poweredBy: "مدعوم من",
  },
  restaurantProfile: {
    allCategories: "جميع الفئات",
    noDishes: "لا توجد أطباق في هذه الفئة.",
    welcomeMessage: "مرحباً بكم في مطعمنا! استكشفوا قائمتنا الشهية.",
  },
  dishDetails: {
    close: "إغلاق",
    nutritionalInfo: "المعلومات الغذائية",
    calories: "سعرات حرارية",
    protein: "بروتين",
    carbs: "كربوهيدرات",
    fat: "دهون",
    weight: "وزن",
    ingredients: "مكونات",
    noAdditionalInfo: "لا تتوفر معلومات إضافية",
  },
  legal: {
    general: {
      lastUpdated: "Last Updated: February 4, 2026",
      contactPhone: "Contact Phone",
    },
    privacy: {
      title: "Privacy Policy",
      intro: {
        title: "1. Introduction",
        content:
          'Welcome to Restoria QR ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.',
      },
      sections: {
        infoCollect: {
          title: "2. Information We Collect",
          content: "We collect information that you provide directly to us...",
        },
        howUse: {
          title: "3. How We Use Your Information",
          content:
            "We use your information to provide, maintain, and improve our services...",
        },
        payment: {
          title: "4. Payment Processing",
          content:
            "All payment transactions are processed by Paddle.com Market Limited...",
        },
        dataSharing: {
          title: "5. Data Sharing and Disclosure",
          content:
            "We may share your information with Service Providers and for Legal Requirements.",
        },
        retention: {
          title: "6. Data Retention",
          content:
            "We retain your personal information for as long as necessary...",
        },
        rights: {
          title: "7. Your Rights (GDPR)",
          content:
            "If you are a resident of the European Economic Area (EEA), you have specific rights...",
        },
        contact: {
          title: "13. Contact Us",
          content:
            "If you have any questions about this Privacy Policy, please contact us.",
        },
      },
    },
    terms: {
      title: "Terms & Conditions",
      intro: {
        title: "1. Agreement to Terms",
        content:
          "By accessing or using Restoria QR, you agree to be bound by these Terms...",
      },
      sections: {
        desc: {
          title: "2. Description of Service",
          content:
            "Restoria QR provides a cloud-based digital menu management system...",
        },
        account: {
          title: "3. Account Registration",
          content: "To use the Service, you must provide accurate information.",
        },
        payment: {
          title: "4. Subscription and Payments",
          content: "All payments are processed by Paddle.com Market Limited.",
        },
        cancel: {
          title: "5. Cancellation and Refunds",
          content: "You may cancel your subscription at any time.",
        },
        content: {
          title: "6. User Content and Data",
          content: "You retain all rights to the content you upload.",
        },
        termination: {
          title: "10. Termination",
          content:
            "We may terminate or suspend your account immediately if you breach these Terms.",
        },
      },
    },
    refund: {
      title: "Refund Policy",
      intro: {
        title: "1. Overview",
        content:
          "At Restoria QR, we want you to be completely satisfied. All payments are processed by Paddle.",
      },
      sections: {
        trial: {
          title: "2. Free Trial Period",
          content:
            "We offer a 7-day free trial for the Starter plan. You will not be charged during this period.",
        },
        eligibility: {
          title: "3. Refund Eligibility",
          content:
            "We offer a 14-day money-back guarantee for first-time subscribers.",
        },
        request: {
          title: "4. How to Request a Refund",
          content: "Contact our support team at support@restoriaqr.com.",
        },
        processing: {
          title: "5. Refund Processing",
          content:
            "Refunds are processed through Paddle within 5-10 business days.",
        },
      },
    },
  },
};

export default messages;
