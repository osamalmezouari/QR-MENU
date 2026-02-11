import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Log in",
    emailLabel: "Email",
    passwordLabel: "Password",
    submitButton: "Log in",
    forgotPasswordButton: "Forgot your password?",
    registerButton: "Register",
  },
  register: {
    title: "Register",
    submitButton: "Register",
    loginButton: "Log in",
    checkYourEmailForConfirmation: "Check your email for confirmation",
  },
  resetPassword: {
    title: "Reset Password",
    emailLabel: "Email",
    resetButton: "Reset",
    checkYourEmailToReset: "Check your email to reset your password",
    checkYourEmail: "Check your email",
    passwordChangedSuccesfully: "Password changed successfully",
  },
  commonValidation: {
    required: "This field is required",
    email: "This field must be a valid email address",
    passwordConfirm: "Passwords must match",
  },
  common: {
    emailLabel: "Email",
    passwordLabel: "Password",
    passwordConfirmLabel: "Confirm password",
    backButton: "Back",
    noTranslation: "No translation",
    passwordSpecialCharacterValidation:
      "Password must contain a special character",
    passwordLengthValidation: "Password must be at least 8 characters long",
    passwordUppercaseValidation: "Password must contain an uppercase letter",
    passwordLowercaseValidation: "Password must contain a lowercase letter",
    passwordConfirmationValidation: "Passwords must match",
    confirmYourEmail: "Confirm your email",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "Restaurants",
    headingText: "Create and manage your restaurants.",
    createMenu: "Create Restaurant",
    noMenusCreated: "No Restaurants Created",
    noMenusCreatedDescription: "You haven't created any restaurants yet",
    restaurantsUsed: "restaurants",
    upgradePlan: "Upgrade Plan",
    subscribeToPlan: "Subscribe to a Plan",
    limitReached:
      "You've reached your plan's restaurant limit. Upgrade to create more restaurants.",
    noSubscription:
      "You need an active subscription to create restaurants. Please subscribe to a plan.",
  },
  menuCard: {
    published: "Published",
    notPublished: "Not Published",
  },
  dashboardSidenav: {
    menus: "Restaurants",
    billing: "Billing",
    transactions: "Transactions",
    affiliates: "Affiliates",
    settings: "Settings",
  },
  settingsPage: {
    headerDescription: "Manage your account settings",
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
      confirmInputLabel: 'Type "{{confirmationText}}" to confirm',
      confirmInputPlaceholder: "Type confirmation text here",
      confirmationText: "DELETE MY ACCOUNT",
      confirmationMismatch:
        "Text does not match. Please type exactly: {{confirmationText}}",
    },
  },
  createMenu: {
    header: "Create",
    title: "Create your Restaurant",
  },
  editMenu: {
    header: "Edit",
    title: "Edit your Restaurant",
  },
  menuOperations: {
    editMenu: "Edit Menu",
    deleteMenu: "Delete Menu",
    areYouSureYouWantToDeleteThisMenu:
      "Are you sure you want to delete this menu?",
    itCannotBeUndone: "This operation cannot be undone",
    cancel: "Cancel",
    delete: "Delete",
    open: "Open",
    menuDeleted: "Menu Deleted",
    menuDeletedDescription: "Your menu has been deleted successfully",
  },
  addCategoryButton: {
    addCategory: "Add Category",
    editCategory: "Edit Category",
    edit: "Edit",
  },
  addDishButton: {
    addDish: "Add Dish",
    editDish: "Edit Dish",
    edit: "Edit",
  },
  categoryForm: {
    isVisible: "Visible on menu",
    save: "Save",
  },
  deleteDishButton: {
    delete: "Delete",
    deleteDish: "Delete Dish",
    areYouSureYouWantToDeleteThisDish:
      "Are you sure you want to delete this dish",
    cancel: "Cancel",
  },
  deleteVariantButton: {
    delete: "Delete",
    deleteVariant: "Delete Variant",
    areYouSureYouWantToDeleteThisVariant:
      "Are you sure you want to delete this variant",
    cancel: "Cancel",
  },
  dishForm: {
    descriptionPlaceholder: "Ruskie dumplings with fried onions and bacon.",
    dishName: "Dish Name",
    dishDescription: "Dish Description",
    priceInPLN: "Price",
    dishPhoto: "Dish Photo",
    categoryLabel: "Category",
    macronutrientsButton: "Macronutrients",
    calories: "Calories",
    protein: "Protein (g)",
    carbs: "Carbs (g)",
    fat: "Fat (g)",
    weight: "Weight (g)",
    macronutrientsDescription:
      "These fields are optional. Users would appreciate it!",
    ingredientsLabel: "Ingredients",
    ingredientsPlaceholder: "Type to add ingredients...",
    addIngredient: "Add",
    isVisible: "Visible on menu",
  },
  menuForm: {
    save: "Save",
    menuLogoImage: "Restaurant Logo",
    backgroundImage: "Restaurant Background Image",
    nameOfRestaurant: "Restaurant Name",
    city: "City",
    streetAndNumber: "Street and Building Number",
    phoneNumber: "Phone Number",
    currencySymbol: "Currency Symbol",
  },
  userAccountNav: {
    dashboard: "Dashboard",
    settings: "Settings",
    billing: "Billing",
    logout: "Logout",
  },
  navbar: {
    login: "Login",
    home: "Home",
    dashboard: "Dashboard",
    features: "Features",
    pricing: "Pricing",
    faqs: "FAQs",
    contact: "Contact",
  },
  menuCreator: {
    changeLanguage: "Change Language",
    noDishes: "No Dishes",
    noDishesDescription:
      "You haven't created any dishes for this category yet.",
    AddDishesToCategory: "Add Dishes to Category",
    noCategory: "No Category",
    dishesList: "Dish List",
    categoryNotTranslated: "Category not translated",
    dishNotTranslated:
      "Dish not translated. Please add translations for all languages before publishing the menu.",
    variantsNotTranslated: "One of the variants is not translated",
    variantNotTranslated: "Variant is not translated",
    variants: "Variants",
  },
  menuPdfGenerator: {
    menu: "MENU",
    generatePDFToPrint: "Generate PDF for Printing",
  },
  languageSelector: {
    saved: "Saved",
    changesSaved: "Changes have been saved",
    save: "Save",
  },
  sidebar: {
    menu: "Menu",
    restaurant: "Restaurant",
    QRMenu: "QR Menu",
    edit: "Edit",
    restaurantMenu: "Restaurant Menu",
    overview: "Overview",
    menuEditor: "Menu Editor",
    settings: "Settings",
    backToDashboard: "Back to Dashboard",
  },
  restaurantDashboard: {
    menuNotFound: "Menu Not Found",
    restaurant: "Restaurant",
    publish: "Publish",
    unpublish: "Unpublish",
    manageMenu: "Manage Menu Card",
    settings: "Settings",
    availableLanguages: "Available Menu Languages:",
    yourQRCode: "Your QR Code",
    menuPreview: "Menu Preview",
    menuPublished: "Published",
    menuNotPublished: "Not Published",
    defaultLanguage: "Default menu language",
    upgradeAccount: "Subscribe to a plan to activate your menu",
    menuUnpublishedNotification: "Menu has been unpublished",
    menuUnpublishedNotificationDescription:
      "Your menu has been unpublished. Users will not be able to see your menu.",
    menuPublishedNotification: "Menu has been published",
    menuPublishedNotificationDescription:
      "Your menu has been published. Users will be able to see your menu.",
    // New keys
    viewQRCode: "View QR Code",
    scanQRCode: "Scan this QR code to view your menu",
    linkCopied: "Link copied!",
    linkCopiedDesc: "Menu URL copied to clipboard",
    copyLink: "Copy Link",
    qrDownloaded: "QR Downloaded!",
    qrDownloadedDesc: "QR code saved as PNG",
    downloadQR: "Download QR Code",
    viewLiveMenu: "View your live menu",
    editDishes: "Edit dishes & categories",
  },
  languageToggle: {
    toggleLanguage: "Toggle Language",
  },
  imageUploadInput: {
    restore: "Restore",
  },
  cropImageModal: {
    adjustImage: "Adjust Image",
    close: "Close",
  },
  colorModeToggle: {
    toggleTheme: "Toggle Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  landingPage: {
    backgroundAlt: "Landing background image",
    section1: {
      header: "Innovative Online",
      headerHighlight: "Menu",
      headerSuffix: "for Your Restaurant",
      description:
        "Create and customize online menus and get your own QR codes to provide customers with convenience and quick ordering",
      getStarted: "Get Started",
      learnMore: "Learn More",
      featuredOn: "Featured on",
      productHunt: "Product Hunt",
      heroImageAlt: "Hero image",
      credit: "Made by",
    },
    section2: {
      showcaseAlt: "Showcase image",
      featuresTitle: "Our Powerful Features...",
      restaurantSuccess: "Your Restaurant Success!",
      discoverWhy:
        "Discover why our project is the perfect solution for your restaurant",
      createCustomize: "Create and customize",
      onlineMenus: "online menus",
      onlineMenusDescription:
        "Create attractive online menus in a few easy steps. Customize them to your style and seasonal menu changes, without the need for technical knowledge.",
      generateQR: "Generate",
      qrCodes: "QR codes",
      streamlinedOrders: "for streamlined orders",
      qrCodesDescription:
        "Generate unique QR codes that allow your customers to scan the menu and place touchless orders. This speeds up service and enhances safety.",
      easyMenu: "Easy menu",
      priceManagement: "and price management",
      menuPriceManagementDescription:
        "Control your menu and prices from anywhere. Update them in real-time, responding to market and seasonal changes.",
      manageOnlineOrders: "Manage online orders",
      manageOnlineOrdersDescription:
        "By collecting data on orders and customer preferences, you can customize menus, promotional offers, and services to their needs, leading to loyalty and profits.",
      enhanceCustomerService: "Enhance customer service",
      enhanceCustomerServiceDescription:
        "Improve the quality of service with an easier and more intuitive online menu. Your customers gain faster and more personalized access to dishes.",
      showcaseMobileAlt: "Showcase mobile image",
    },
    section3: {
      pricingTitle: "Pricing plans",
      planPro: "Plan Pro",
      oneMonthFree: "(1 month free trial)",
      enterprise: "Enterprise",
      contactUs: "(Contact us)",
    },
    pricing: {
      toggle: {
        monthly: "Monthly",
        annually: "Yearly",
      },
      standard: {
        name: "Standard",
        description: "Innovate your dining experience with online menus.",
        feature1: "Create menu for your restaurant",
        feature2: "Show macronutrients, allergens, and more",
        feature3: "Menu Translations",
      },
      enterprise: {
        name: "Enterprise",
        price: "Contact Us",
        yearlyPrice: "Contact Us",
        description:
          "Manage all restaurants restaurant with our powerful features and integrations.",
        feature1: "Custom domain",
        feature2: "Personalized branding",
        feature3: "24/7 Support",
        extraBenefits: "Everything in free plan, plus",
      },
    },
    // New landing page content
    hero: {
      title: "Modern Restaurant",
      titleHighlight: "QR Menus",
      subtitle:
        "Multi-language support. Zero printing costs. Instant updates. Create a menu your customers scan, read in their language, and love.",
      saveMoney: "Save Money",
      noPrintingCosts: "No more printing costs",
      updateInstantly: "Update Instantly",
      changePricesSeconds: "Change prices and items in seconds",
      excellentOn: "Rate us on",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Get Started in 4 Simple Steps",
      step1: "Add Your Restaurant",
      step2: "Build Your Menu",
      step3: "Print Your QR Code",
      step4: "Customers Scan & Order",
    },
    features: {
      tagline: "Why Restoria QR",
      title: "Save Time, Save Money,",
      titleHighlight: "Reach Everyone",
      subtitle: "Three powerful features that help restaurants grow smarter.",
      multiLanguage: {
        title: "Multi-Language",
        titleSuffix: "Menus",
        description:
          "Offer your menu in 10 languages including Arabic, English, French, Spanish, German, Italian, Portuguese, Polish, Dutch, and Greek. Tourists and locals alike can read your menu in their own language.",
      },
      zeroPrinting: {
        title: "Zero",
        titleSuffix: "Printing Costs",
        description:
          "Stop reprinting menus every time prices change. Update your digital menu once, and every customer sees the latest version instantly.",
      },
      instantUpdates: {
        title: "Instant",
        titleSuffix: "Menu Updates",
        description:
          "Change a dish, update a price, or add a photo — it takes seconds. Customers scanning your QR code always see the freshest menu.",
      },
    },
    showcase: {
      tagline: "For Owners & Customers",
      title: "Smarter Restaurant Management",
      description:
        "Update your menu instantly and save on printing costs while giving customers a seamless digital experience. No app downloads required — just scan and order.",
      feature1: "Update prices & items instantly",
      feature2: "Zero printing costs forever",
      feature3: "10 Languages",
      feature4: "No App Needed - Works on any phone",
    },
    newPricing: {
      tagline: "Pricing Plans",
      title: "Simple, Transparent",
      titleHighlight: "Pricing",
      subtitle:
        "Choose the plan that fits your restaurant. All plans include yearly billing with no hidden fees.",
      discount: "-30%",
      mostPopular: "Most Popular",
      paymentNote:
        "Payment via bank transfer. Get instant access to your account with flexible 24-hour payment terms.",
      monthly: "Monthly",
      yearly: "Yearly",
      perMonth: "/month",
      savePercent: "Save 29%",
      tax: "tax excluded",
      starter: {
        name: "Starter",
        subtitle: "1 Restaurant",
        originalPrice: "$120",
        price: "$85",
        monthlyPrice: "$10",
        period: "/year",
        description: "Perfect for single-location restaurants",
        feature1: "Manage 1 restaurant",
        feature2: "Digital QR menu with instant updates",
        feature3: "Multi-language support (10 languages)",
        feature4: "Menu categories & dish variants",
        feature5: "Nutritional info & dietary tags",
        feature6: "Generate QR codes & unique menu URL",
        feature7: "Publish/unpublish menus anytime",
        buttonText: "Subscribe",
        buttonTextMonthly: "Start 7-Day Free Trial",
      },
      pro: {
        name: "Pro",
        subtitle: "2 Restaurants",
        originalPrice: "$240",
        price: "$170",
        monthlyPrice: "$20",
        period: "/year",
        description: "Best for growing restaurant groups",
        feature1: "Manage 2 restaurants",
        feature2: "All Starter features per restaurant",
        feature3: "Multi-restaurant dashboard",
        feature4: "Personalized onboarding support",
        feature5: "Multi-language menus per restaurant",
        feature6: "QR code generation per location",
        feature7: "Priority customer support",
        buttonText: "Choose Pro",
      },
      business: {
        name: "Business",
        subtitle: "3+ Restaurants",
        price: "Custom",
        period: "/year",
        description: "Ideal for franchises & large groups",
        feature1: "Manage 3+ restaurants",
        feature2: "All Pro features",
        feature3: "Flexible per-restaurant pricing",
        feature4: "Custom onboarding & priority support",
        feature5: "Multi-language menus for all locations",
        feature6: "Dedicated account management",
        feature7: "Perfect for franchises",
        buttonText: "Contact Sales",
      },
    },
    faqs: {
      tagline: "Got Questions?",
      title: "Frequently Asked",
      titleHighlight: "Questions",
      subtitle:
        "Everything you need to know about Restoria QR and digital menus",
      q1: {
        question: "How does Restoria QR save me money?",
        answer:
          "With Restoria QR, you never need to reprint menus again. Every time you change a price, add a dish, or update your offerings, your digital menu updates instantly — at no extra cost. Print once (just your QR code), and you're done forever.",
      },
      q2: {
        question: "What languages does Restoria QR support?",
        answer:
          "Restoria QR supports 10 languages: Arabic, English, French, Spanish, German, Italian, Portuguese, Polish, Dutch, and Greek. Your customers simply tap to switch languages — perfect for tourist areas and international guests.",
      },
      q3: {
        question: "How fast can I update my menu?",
        answer:
          "Instantly. Change a price, mark an item as sold out, or add a new dish — it takes just seconds. As soon as you save, every customer scanning your QR code sees the updated menu immediately.",
      },
      q4: {
        question: "Do my customers need to download an app?",
        answer:
          "No. Customers simply scan your QR code with their phone's camera, and your menu opens directly in their browser. No downloads, no sign-ups — just an instant, smooth experience.",
      },
      q5: {
        question: "Is there a free plan I can start with?",
        answer:
          "Yes! Our free Starter plan lets you create a basic menu with up to 10 items and one QR code. It's the perfect way to try Restoria QR before upgrading to unlock more features.",
      },
      q6: {
        question: "Can I add photos to my menu items?",
        answer:
          "Absolutely. Upload photos for any menu item to make your dishes look irresistible. High-quality images help customers decide faster and can increase orders.",
      },
    },
    cta: {
      title: "We'll Digitize Your Menu For You",
      subtitle:
        "Have a paper or book menu? Send it to us by email and our team will transform it into a beautiful digital menu — ready for QR codes and instant updates.",
      contactUs: "Contact Us",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Saved",
    changeSavedDescription: "Changes have been saved",
    save: "Save",
  },
  notFound: {
    title: "Page not found",
    goBack: "Go back to main page",
  },
  errorPage: {
    title: "An Error Occurred",
    description: "We apologize! If the problem persists, please contact us at",
    tryAgain: "Try Again",
    goBack: "Go back to the main page",
  },
  tags: {
    keto: "Keto",
    vegan: "Vegan",
    vegetarian: "Vegetarian",
    glutenFree: "Gluten Free",
    lactoseFree: "Lactose Free",
    lowCarb: "Low Carb",
    highProtein: "High Protein",
    lowFat: "Low Fat",
    highFiber: "High Fiber",
    sugarFree: "Sugar Free",
    organic: "Organic",
  },
  dishVariantForm: {
    variantName: "Variant Name",
    variantDescription: "Variant Description",
    priceInPLN: "Price",
    variantNamePlaceholder: "Combo box",
    variantDescriptionPlaceholder: "Combo box includes fries and a drink.",
  },
  addDishVariantButton: {
    edit: "Edit",
    addVariant: "Add Variant",
    editVariant: "Edit Variant",
  },
  globalMetadata: {
    title: "Online Menu for Your Restaurant",
    description:
      "Create and customize online menus and generate your own QR codes to provide customers with convenience and quick ordering.",
    keywords:
      "menu, restaurant, online, QR, orders, dining, restaurants, food, restaurant, dining",
    category: "Restaurant",
    openGraph: {
      title: "Online Menu for Your Restaurant",
      description:
        "Create and customize online menus and generate your own QR codes to provide customers with convenience and quick ordering.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - create your online menu",
      locale: "pl_PL",
    },
    twitter: {
      title: "Online Menu for Your Restaurant",
      description:
        "Create and customize online menus and generate your own QR codes to provide customers with convenience and quick ordering.",
    },
  },
  googleReviewGuideModal: {
    title: "How to add a Google review link to your menu?",
    step: "Step {step}",
    description:
      "Utwórz link do recenzji Google dla swojej restauracji i dodaj go do swojego menu. Dzięki temu Twoi klienci będą mogli zostawić recenzję Twojej restauracji w Google.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Find your restaurant on Google Maps",
      step2: "2. Click on 'Write a review'",
      step3:
        "3. Copy the link from the address bar and paste it in the 'Google Review Link' field in the 'Restaurant' tab of the menu editor",
    },
    googleDashboard: {
      name: "Google My Business Dashboard",
      step1: "Go to Google My Business dashboard",
      step2:
        "If you have multiple locations, select the location you want to add a review link to.",
      step3: "Click on 'Home' in the left menu",
      step4: "Click on 'Get more reviews'",
      step5: "Copy the link from the address bar. ",
      step6:
        "Paste the link in the 'Google Review Link' field in the 'Restaurant' tab of the menu editor",
    },
    ready: "Ready!",
  },
  socialMediaForm: {
    title: "Social Media",
    facebookPlaceholder: "Facebook Link",
    instagramPlaceholder: "Instagram Link",
    googlePlaceholder: "Google Review Link",
    save: "Save",
    description:
      "Add links to your social media to increase the reach of your restaurant.",
    updatedToastTitle: "Social media links updated",
    updatedToastDescription:
      "Your social media links have been updated successfully",
  },
  toastCommon: {
    errorTitle: "Error",
    errorDescription: "Something went wrong",
  },
  menuPrintCreator: {
    title: "QR Code Card Creator",
    socialMediaLabel: "Social Media",
    socialMediaDescription:
      "Add your social media handles to your menu to increase your followers.",
    instagramHandlePlaceholder: "Instagram Handle",
    facebookHandlePlaceholder: "Facebook Handle",
    wifiPasswordLabel: "Wifi Password",
    wifiPasswordDescription:
      "If you have a wifi password, add it to your menu to make it easier for your customers to connect.",
    wifiPasswordPlaceholder: "Your wifi password",
    restaurantNameLabel: "Add Restaurant Name",
    qrCodeEnabledLabel: "Include Logo in QR Code",
  },
  billing: {
    heading: "Billing",
    description: "Manage your billing information and subscription plan.",
    cancel: "Cancel",
    areYouSureYouWantToCancelSubscription:
      "Are you sure you want to cancel your subscription?",
    sadToSeeYouGo:
      "We are sad to see you go :(, if you have any feedback that can help us improve, please write to us at: support@restoriaqr.com",
    continue: "Continue",
    plan: "Plan",
    trialDaysRemaining: "{{days}}-Day Trial",
    currentPeriod: "Current Period",
    nextBillingDate: "Next Billing Date",
    startedAt: "Member Since",
    viewPlans: "View Plans",
    scheduleCancellation: "Schedule Cancellation",
    confirmCancellation: "Confirm Cancellation",
    scheduling: "Scheduling...",
    cancellationNote:
      "Your subscription will remain active until the end of the current billing period.",
    cancellationScheduled: "Cancellation Scheduled",
    cancellationScheduledTitle: "Cancellation Scheduled",
    cancellationScheduledMessage:
      "Your subscription is scheduled to be cancelled on {{date}}",
    subscriptionPlan: "Subscription Plan",
    subscriptionDescription:
      "Online menu and QR Code for your customers to scan.",
    youAreCurrentlyOn: {
      firstPart: "Your plan: ",
      premium: "premium",
      free: "free",
    },
    customerPortal: {
      goTo: "Go to your customer portal to manage your subscription.",
      description:
        "View payment history, download invoices, and manage subscriptions and payment methods.",
      title: "Customer portal",
    },
  },
  contactUsCard: {
    title: `Provide us with your current menu, and we'll handle everything—from design and integration to setup.`,
    subtitle:
      "Our team stands ready to assist you. Trust in our Menu QR Creator service; we'll do it all for you, crafting the ultimate menu experience with seamless QR integration and real-time updates.",
    contactUs: "Contact us:",
  },
  affiliates: {
    title: "Affiliates",
    description: "Manage your affiliates system",
    comingSoon: "Coming soon!",
  },
  transactions: {
    heading: "Transactions",
    description: "View your payment history and invoices.",
    paymentHistory: "Payment History",
    historyDescription: "All your payments and invoices from Paddle.",
    date: "Date",
    invoice: "Invoice",
    product: "Product",
    status: "Status",
    amount: "Amount",
    noTransactions: "No transactions yet",
    noTransactionsDescription:
      "Your payment history will appear here once you make a purchase.",
  },
  notifications: {
    menuNotFound: "Menu not found",
    subscriptionCancelled: "Subscription cancelled",
    subscriptionCancelledDescription:
      "Feel free to give us feedback on how can we improve! support@restoriaqr.com",
    somethingWentWrong: "Something went wrong.",
    tryAgainLater: "Try again later.",
    dishSaved: "Dish saved successfully",
    dishSavedDescription: "Your dish has been updated",
  },
  footer: {
    description:
      "Create beautiful digital menus and QR codes for your restaurant. The modern way to showcase your offerings.",
    product: "Product",
    aboutUs: "About us",
    whatWeDo: "What we do",
    contactUs: "Contact us",
    followUs: "Follow us",
    legal: "Legal",
    privacyPolicy: "Privacy Policy",
    termsAndConditions: "Terms & Conditions",
    refundPolicy: "Refund Policy",
    discordCommunity: "Discord community",
    twitterPage: "Twitter page",
    ventures: "Miłosz Jankiewicz ventures.",
    allRightsReserved: "© {{year}} Restoria QR. All rights reserved.",
  },
  paymentSuccess: {
    title: "Payment successful",
    message: "Success! Your payment is complete, and you're all set.",
    goToDashboard: "Go to Dashboard",
    poweredBy: "Powered by",
  },
  restaurantProfile: {
    allCategories: "All Categories",
    noDishes: "No dishes available in this category.",
    welcomeMessage: "Welcome to our restaurant! Explore our delicious menu.",
  },
  dishDetails: {
    close: "Close",
    nutritionalInfo: "Nutritional Information",
    calories: "Calories",
    protein: "Protein",
    carbs: "Carbs",
    fat: "Fat",
    weight: "Weight",
    ingredients: "Ingredients",
    noAdditionalInfo: "No additional information available",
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
          "Welcome to Restoria QR. We are committed to protecting your personal information and your right to privacy.",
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
