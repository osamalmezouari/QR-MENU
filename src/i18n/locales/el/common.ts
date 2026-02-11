import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Σύνδεση",
    emailLabel: "Email",
    passwordLabel: "Κωδικός",
    submitButton: "Σύνδεση",
    forgotPasswordButton: "Ξεχάσατε τον κωδικό;",
    registerButton: "Εγγραφή",
  },
  register: {
    title: "Εγγραφή",
    submitButton: "Εγγραφή",
    loginButton: "Σύνδεση",
    checkYourEmailForConfirmation: "Ελέγξτε το email σας για επιβεβαίωση",
  },
  resetPassword: {
    title: "Επαναφορά Κωδικού",
    emailLabel: "Email",
    resetButton: "Επαναφορά",
    checkYourEmailToReset: "Ελέγξτε το email σας για επαναφορά κωδικού",
    checkYourEmail: "Ελέγξτε το email σας",
    passwordChangedSuccesfully: "Ο κωδικός άλλαξε επιτυχώς",
  },
  commonValidation: {
    required: "Αυτό το πεδίο είναι υποχρεωτικό",
    email: "Αυτό το πεδίο πρέπει να είναι έγκυρη διεύθυνση email",
    passwordConfirm: "Οι κωδικοί πρέπει να ταιριάζουν",
  },
  common: {
    emailLabel: "Email",
    passwordLabel: "Κωδικός",
    passwordConfirmLabel: "Επιβεβαίωση κωδικού",
    backButton: "Πίσω",
    noTranslation: "Δεν υπάρχει μετάφραση",
    passwordSpecialCharacterValidation:
      "Ο κωδικός πρέπει να περιέχει ειδικό χαρακτήρα",
    passwordLengthValidation:
      "Ο κωδικός πρέπει να έχει τουλάχιστον 8 χαρακτήρες",
    passwordUppercaseValidation: "Ο κωδικός πρέπει να περιέχει κεφαλαίο γράμμα",
    passwordLowercaseValidation: "Ο κωδικός πρέπει να περιέχει πεζό γράμμα",
    passwordConfirmationValidation: "Οι κωδικοί πρέπει να ταιριάζουν",
    confirmYourEmail: "Επιβεβαιώστε το email σας",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "Εστιατόρια",
    headingText: "Δημιουργήστε και διαχειριστείτε τα εστιατόριά σας.",
    createMenu: "Δημιουργία Εστιατορίου",
    noMenusCreated: "Δεν έχουν δημιουργηθεί εστιατόρια",
    noMenusCreatedDescription: "Δεν έχετε δημιουργήσει ακόμα κανένα εστιατόριο",
    restaurantsUsed: "εστιατόρια",
    upgradePlan: "Αναβάθμιση Πλάνου",
    subscribeToPlan: "Εγγραφή σε Πλάνο",
    limitReached:
      "Έχετε φτάσει το όριο εστιατορίων του πλάνου σας. Αναβαθμίστε για να δημιουργήσετε περισσότερα.",
    noSubscription:
      "Χρειάζεστε ενεργή συνδρομή για να δημιουργήσετε εστιατόρια. Παρακαλούμε εγγραφείτε σε πλάνο.",
  },
  menuCard: {
    published: "Δημοσιευμένο",
    notPublished: "Μη Δημοσιευμένο",
  },
  dashboardSidenav: {
    menus: "Εστιατόρια",
    billing: "Χρεώσεις",
    transactions: "Συναλλαγές",
    affiliates: "Συνεργάτες",
    settings: "Ρυθμίσεις",
  },
  settingsPage: {
    headerDescription: "Διαχειριστείτε τις ρυθμίσεις του λογαριασμού σας",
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
    header: "Δημιουργία",
    title: "Δημιουργήστε το Εστιατόριό σας",
  },
  editMenu: {
    header: "Επεξεργασία",
    title: "Επεξεργαστείτε το Εστιατόριό σας",
  },
  menuOperations: {
    editMenu: "Επεξεργασία Μενού",
    deleteMenu: "Διαγραφή Μενού",
    areYouSureYouWantToDeleteThisMenu:
      "Είστε σίγουροι ότι θέλετε να διαγράψετε αυτό το μενού;",
    itCannotBeUndone: "Αυτή η ενέργεια δεν μπορεί να αναιρεθεί",
    cancel: "Ακύρωση",
    delete: "Διαγραφή",
    open: "Άνοιγμα",
    menuDeleted: "Το μενού διαγράφηκε",
    menuDeletedDescription: "Το μενού σας διαγράφηκε επιτυχώς",
  },
  addCategoryButton: {
    addCategory: "Προσθήκη Κατηγορίας",
    editCategory: "Επεξεργασία Κατηγορίας",
    edit: "Επεξεργασία",
  },
  addDishButton: {
    addDish: "Προσθήκη Πιάτου",
    editDish: "Επεξεργασία Πιάτου",
    edit: "Επεξεργασία",
  },
  categoryForm: {
    isVisible: "Ορατό στο μενού",
    save: "Αποθήκευση",
  },
  deleteDishButton: {
    delete: "Διαγραφή",
    deleteDish: "Διαγραφή Πιάτου",
    areYouSureYouWantToDeleteThisDish:
      "Είστε σίγουροι ότι θέλετε να διαγράψετε αυτό το πιάτο;",
    cancel: "Ακύρωση",
  },
  deleteVariantButton: {
    delete: "Διαγραφή",
    deleteVariant: "Διαγραφή Παραλλαγής",
    areYouSureYouWantToDeleteThisVariant:
      "Είστε σίγουροι ότι θέλετε να διαγράψετε αυτή την παραλλαγή;",
    cancel: "Ακύρωση",
  },
  dishForm: {
    descriptionPlaceholder: "Ζυμαρικά με σάλτσα ντομάτας και μοτσαρέλα.",
    dishName: "Όνομα Πιάτου",
    dishDescription: "Περιγραφή Πιάτου",
    priceInPLN: "Τιμή",
    dishPhoto: "Φωτογραφία Πιάτου",
    categoryLabel: "Κατηγορία",
    macronutrientsButton: "Μακροθρεπτικά",
    calories: "Θερμίδες",
    protein: "Πρωτεΐνη (g)",
    carbs: "Υδατάνθρακες (g)",
    fat: "Λίπος (g)",
    weight: "Βάρος (g)",
    macronutrientsDescription:
      "Αυτά τα πεδία είναι προαιρετικά. Οι πελάτες σας θα το εκτιμήσουν!",
    ingredientsLabel: "Συστατικά",
    ingredientsPlaceholder: "Πληκτρολογήστε για να προσθέσετε συστατικά...",
    addIngredient: "Προσθήκη",
    isVisible: "Ορατό στο μενού",
  },
  menuForm: {
    save: "Αποθήκευση",
    menuLogoImage: "Λογότυπο Εστιατορίου",
    backgroundImage: "Εικόνα Φόντου Εστιατορίου",
    nameOfRestaurant: "Όνομα Εστιατορίου",
    city: "Πόλη",
    streetAndNumber: "Οδός και Αριθμός",
    phoneNumber: "Τηλέφωνο",
    currencySymbol: "Σύμβολο νομίσματος",
  },
  userAccountNav: {
    dashboard: "Πίνακας Ελέγχου",
    settings: "Ρυθμίσεις",
    billing: "Χρεώσεις",
    logout: "Αποσύνδεση",
  },
  navbar: {
    login: "Σύνδεση",
    home: "Αρχική",
    dashboard: "Πίνακας Ελέγχου",
    features: "Χαρακτηριστικά",
    pricing: "Τιμολόγηση",
    faqs: "Συχνές Ερωτήσεις",
    contact: "Επικοινωνία",
  },
  menuCreator: {
    changeLanguage: "Αλλαγή Γλώσσας",
    noDishes: "Δεν υπάρχουν πιάτα",
    noDishesDescription:
      "Δεν έχετε δημιουργήσει ακόμα πιάτα για αυτή την κατηγορία.",
    AddDishesToCategory: "Προσθήκη Πιάτων στην Κατηγορία",
    noCategory: "Χωρίς Κατηγορία",
    dishesList: "Λίστα Πιάτων",
    categoryNotTranslated: "Η κατηγορία δεν έχει μεταφραστεί",
    dishNotTranslated:
      "Το πιάτο δεν έχει μεταφραστεί. Παρακαλώ προσθέστε μεταφράσεις για όλες τις γλώσσες πριν δημοσιεύσετε το μενού.",
    variantsNotTranslated: "Μία από τις παραλλαγές δεν έχει μεταφραστεί",
    variantNotTranslated: "Η παραλλαγή δεν έχει μεταφραστεί",
    variants: "Παραλλαγές",
  },
  menuPdfGenerator: {
    menu: "ΜΕΝΟΥ",
    generatePDFToPrint: "Δημιουργία PDF για Εκτύπωση",
  },
  languageSelector: {
    saved: "Αποθηκεύτηκε",
    changesSaved: "Οι αλλαγές αποθηκεύτηκαν",
    save: "Αποθήκευση",
  },
  sidebar: {
    menu: "Μενού",
    restaurant: "Εστιατόριο",
    QRMenu: "QR Μενού",
    edit: "Επεξεργασία",
    restaurantMenu: "Μενού Εστιατορίου",
    overview: "Επισκόπηση",
    menuEditor: "Επεξεργαστής Μενού",
    settings: "Ρυθμίσεις",
    backToDashboard: "Επιστροφή στον Πίνακα",
  },
  restaurantDashboard: {
    menuNotFound: "Το μενού δεν βρέθηκε",
    restaurant: "Εστιατόριο",
    publish: "Δημοσίευση",
    unpublish: "Απόσυρση",
    manageMenu: "Διαχείριση Κάρτας Μενού",
    settings: "Ρυθμίσεις",
    availableLanguages: "Διαθέσιμες Γλώσσες Μενού:",
    yourQRCode: "Ο QR Κωδικός σας",
    menuPreview: "Προεπισκόπηση Μενού",
    menuPublished: "δημοσιευμένο",
    menuNotPublished: "μη δημοσιευμένο",
    defaultLanguage: "Προεπιλεγμένη γλώσσα μενού",
    upgradeAccount:
      "Εγγραφείτε σε ένα πλάνο για να ενεργοποιήσετε το μενού σας",
    menuUnpublishedNotification: "Το μενού αποσύρθηκε",
    menuUnpublishedNotificationDescription:
      "Το μενού σας αποσύρθηκε. Οι χρήστες δεν θα μπορούν να δουν το μενού σας.",
    menuPublishedNotification: "Το μενού δημοσιεύτηκε",
    menuPublishedNotificationDescription:
      "Το μενού σας δημοσιεύτηκε. Οι χρήστες θα μπορούν να δουν το μενού σας.",
    viewQRCode: "Προβολή QR Κωδικού",
    scanQRCode: "Σκανάρετε αυτόν τον QR κωδικό για να δείτε το μενού σας",
    linkCopied: "Ο σύνδεσμος αντιγράφηκε!",
    linkCopiedDesc: "Το URL του μενού αντιγράφηκε στο πρόχειρο",
    copyLink: "Αντιγραφή συνδέσμου",
    qrDownloaded: "Το QR κατεβάστηκε!",
    qrDownloadedDesc: "Ο QR κωδικός αποθηκεύτηκε ως PNG",
    downloadQR: "Λήψη QR Κωδικού",
    viewLiveMenu: "Δείτε το ζωντανό μενού σας",
    editDishes: "Επεξεργασία πιάτων και κατηγοριών",
  },
  languageToggle: {
    toggleLanguage: "Αλλαγή Γλώσσας",
  },
  imageUploadInput: {
    restore: "Επαναφορά",
  },
  cropImageModal: {
    adjustImage: "Προσαρμογή Εικόνας",
    close: "Κλείσιμο",
  },
  colorModeToggle: {
    toggleTheme: "Αλλαγή Θέματος",
    light: "Φωτεινό",
    dark: "Σκοτεινό",
    system: "Σύστημα",
  },
  landingPage: {
    backgroundAlt: "Εικόνα φόντου αρχικής σελίδας",
    section1: {
      header: "Καινοτόμο Online",
      headerHighlight: "Μενού",
      headerSuffix: "για το Εστιατόριό σας",
      description:
        "Δημιουργήστε και προσαρμόστε online μενού και αποκτήστε τους δικούς σας QR κώδικες για να προσφέρετε στους πελάτες ευκολία και γρήγορη παραγγελία",
      getStarted: "Ξεκινήστε",
      learnMore: "Μάθετε Περισσότερα",
      featuredOn: "Προβάλλεται σε",
      productHunt: "Product Hunt",
      heroImageAlt: "Κύρια εικόνα",
      credit: "Δημιουργήθηκε από",
    },
    section2: {
      showcaseAlt: "Εικόνα παρουσίασης",
      featuresTitle: "Τα Ισχυρά Χαρακτηριστικά μας...",
      restaurantSuccess: "Η Επιτυχία του Εστιατορίου σας!",
      discoverWhy:
        "Ανακαλύψτε γιατί το έργο μας είναι η τέλεια λύση για το εστιατόριό σας",
      createCustomize: "Δημιουργήστε και προσαρμόστε",
      onlineMenus: "online μενού",
      onlineMenusDescription:
        "Δημιουργήστε ελκυστικά online μενού σε λίγα εύκολα βήματα. Προσαρμόστε τα στο στυλ σας και τις εποχιακές αλλαγές μενού, χωρίς τεχνικές γνώσεις.",
      generateQR: "Δημιουργήστε",
      qrCodes: "QR κώδικες",
      streamlinedOrders: "για απλοποιημένες παραγγελίες",
      qrCodesDescription:
        "Δημιουργήστε μοναδικούς QR κώδικες που επιτρέπουν στους πελάτες σας να σκανάρουν το μενού και να κάνουν ανέπαφες παραγγελίες.",
      easyMenu: "Εύκολη διαχείριση μενού",
      priceManagement: "και τιμών",
      menuPriceManagementDescription:
        "Ελέγξτε το μενού και τις τιμές σας από οπουδήποτε. Ενημερώστε τα σε πραγματικό χρόνο.",
      manageOnlineOrders: "Διαχείριση online παραγγελιών",
      manageOnlineOrdersDescription:
        "Συλλέγοντας δεδομένα παραγγελιών και προτιμήσεων πελατών, μπορείτε να προσαρμόσετε τα μενού στις ανάγκες τους.",
      enhanceCustomerService: "Βελτιώστε την εξυπηρέτηση πελατών",
      enhanceCustomerServiceDescription:
        "Βελτιώστε την ποιότητα εξυπηρέτησης με ένα πιο εύκολο και διαισθητικό online μενού.",
      showcaseMobileAlt: "Εικόνα παρουσίασης κινητού",
    },
    section3: {
      pricingTitle: "Πλάνα τιμολόγησης",
      planPro: "Plan Pro",
      oneMonthFree: "(1 μήνας δωρεάν δοκιμή)",
      enterprise: "Enterprise",
      contactUs: "(Επικοινωνήστε μαζί μας)",
    },
    pricing: {
      toggle: {
        monthly: "Μηνιαία",
        annually: "Ετήσια",
      },
      standard: {
        name: "Standard",
        description:
          "Καινοτομήστε την γαστρονομική σας εμπειρία με online μενού.",
        feature1: "Δημιουργία μενού για το εστιατόριό σας",
        feature2: "Εμφάνιση μακροθρεπτικών, αλλεργιογόνων και άλλων",
        feature3: "Μεταφράσεις Μενού",
      },
      enterprise: {
        name: "Enterprise",
        price: "Επικοινωνήστε μαζί μας",
        yearlyPrice: "Επικοινωνήστε μαζί μας",
        description:
          "Διαχειριστείτε όλα τα εστιατόρια με τα ισχυρά χαρακτηριστικά μας.",
        feature1: "Προσαρμοσμένο domain",
        feature2: "Εξατομικευμένο branding",
        feature3: "Υποστήριξη 24/7",
        extraBenefits: "Όλα από το δωρεάν πλάνο, συν",
      },
    },
    hero: {
      title: "Σύγχρονα QR Μενού",
      titleHighlight: "Εστιατορίων",
      subtitle:
        "Υποστήριξη πολλαπλών γλωσσών. Μηδενικά κόστη εκτύπωσης. Άμεσες ενημερώσεις. Δημιουργήστε ένα μενού που οι πελάτες σκανάρουν, διαβάζουν στη γλώσσα τους και αγαπούν.",
      saveMoney: "Εξοικονομήστε Χρήματα",
      noPrintingCosts: "Τέλος τα κόστη εκτύπωσης",
      updateInstantly: "Άμεση Ενημέρωση",
      changePricesSeconds: "Αλλάξτε τιμές και είδη σε δευτερόλεπτα",
      excellentOn: "Εξαιρετικό στο",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Ξεκινήστε σε 4 Απλά Βήματα",
      step1: "Προσθέστε το Εστιατόριό σας",
      step2: "Δημιουργήστε το Μενού σας",
      step3: "Εκτυπώστε τον QR Κωδικό",
      step4: "Οι Πελάτες Σκανάρουν & Παραγγέλνουν",
    },
    features: {
      tagline: "Γιατί Restoria QR",
      title: "Εξοικονομήστε Χρόνο, Εξοικονομήστε Χρήματα,",
      titleHighlight: "Φτάστε σε Όλους",
      subtitle:
        "Τρία ισχυρά χαρακτηριστικά που βοηθούν τα εστιατόρια να αναπτυχθούν πιο έξυπνα.",
      multiLanguage: {
        title: "Πολύγλωσσα",
        titleSuffix: "Μενού",
        description:
          "Προσφέρετε το μενού σας σε 10 γλώσσες: Αραβικά, Αγγλικά, Γαλλικά, Ισπανικά, Γερμανικά, Ιταλικά, Πορτογαλικά, Πολωνικά, Ολλανδικά και Ελληνικά. Τουρίστες και ντόπιοι μπορούν να διαβάσουν το μενού σας στη γλώσσα τους.",
      },
      zeroPrinting: {
        title: "Μηδενικά",
        titleSuffix: "Κόστη Εκτύπωσης",
        description:
          "Σταματήστε να ξαναεκτυπώνετε μενού κάθε φορά που αλλάζουν οι τιμές. Ενημερώστε το ψηφιακό σας μενού μία φορά και κάθε πελάτης βλέπει αμέσως την τελευταία έκδοση.",
      },
      instantUpdates: {
        title: "Άμεσες",
        titleSuffix: "Ενημερώσεις Μενού",
        description:
          "Αλλάξτε ένα πιάτο, ενημερώστε μια τιμή ή προσθέστε μια φωτογραφία — χρειάζονται δευτερόλεπτα. Οι πελάτες που σκανάρουν τον QR κωδικό σας βλέπουν πάντα το πιο φρέσκο μενού.",
      },
    },
    showcase: {
      tagline: "Για Ιδιοκτήτες Εστιατορίων",
      title: "Διαχειριστείτε το Εστιατόριό σας πιο Έξυπνα",
      description:
        "Σταματήστε να σπαταλάτε χρήματα σε εκτυπωμένα μενού που ξεπερνιούνται. Με το Restoria QR, ενημερώνετε το μενού σας μία φορά και κάθε πελάτης βλέπει την τελευταία έκδοση — χωρίς επανεκτύπωση.",
      feature1: "Ενημερώστε τιμές και είδη αμέσως",
      feature2: "Εξαλείψτε τα κόστη εκτύπωσης για πάντα",
      feature3: "10 Γλώσσες",
      feature4: "Χωρίς Εφαρμογή - Λειτουργεί σε κάθε τηλέφωνο",
    },
    newPricing: {
      tagline: "Πλάνα Τιμών",
      title: "Απλή, Διαφανής",
      titleHighlight: "Τιμολόγηση",
      subtitle:
        "Επιλέξτε το πλάνο που ταιριάζει στο εστιατόριό σας. Όλα τα πλάνα περιλαμβάνουν ετήσια χρέωση χωρίς κρυφές χρεώσεις.",
      discount: "-30%",
      mostPopular: "Πιο Δημοφιλές",
      paymentNote:
        "Πληρωμή με τραπεζικό έμβασμα. Αποκτήστε άμεση πρόσβαση στον λογαριασμό σας με ευέλικτους όρους πληρωμής 24 ωρών.",
      monthly: "Μηνιαία",
      yearly: "Ετήσια",
      perMonth: "/μήνα",
      savePercent: "Εξοικονομήστε 29%",
      tax: "καθαρή τιμή",
      starter: {
        name: "Starter",
        subtitle: "1 Εστιατόριο",
        originalPrice: "€99",
        price: "€69",
        monthlyPrice: "€8",
        period: "/έτος",
        description: "Ιδανικό για εστιατόρια μονής τοποθεσίας",
        feature1: "Διαχείριση 1 εστιατορίου",
        feature2: "Ψηφιακό QR μενού με άμεσες ενημερώσεις",
        feature3: "Υποστήριξη πολλαπλών γλωσσών (10 γλώσσες)",
        feature4: "Κατηγορίες μενού & παραλλαγές πιάτων",
        feature5: "Διατροφικές πληροφορίες & ετικέτες διατροφής",
        feature6: "Δημιουργία QR κωδικών & μοναδικό URL μενού",
        feature7: "Δημοσίευση/απόσυρση μενού οποτεδήποτε",
        buttonText: "7 Ημέρες Δωρεάν Δοκιμή",
        buttonTextMonthly: "7 Ημέρες Δωρεάν Δοκιμή",
      },
      pro: {
        name: "Pro",
        subtitle: "Έως 3 Εστιατόρια",
        originalPrice: "€271",
        price: "€190",
        monthlyPrice: "€22",
        period: "/έτος",
        description: "Ιδανικό για αναπτυσσόμενες ομάδες εστιατορίων",
        feature1: "Διαχείριση έως 3 εστιατορίων",
        feature2: "Όλα τα χαρακτηριστικά Starter ανά εστιατόριο",
        feature3: "Πίνακας ελέγχου πολλαπλών εστιατορίων",
        feature4: "Εξατομικευμένη υποστήριξη onboarding",
        feature5: "Πολύγλωσσα μενού ανά εστιατόριο",
        feature6: "Δημιουργία QR κωδικού ανά τοποθεσία",
        feature7: "Προτεραιότητα υποστήριξης πελατών",
        buttonText: "Επιλέξτε Pro",
      },
      business: {
        name: "Business",
        subtitle: "Περισσότερα από 3 Εστιατόρια",
        price: "Προσαρμοσμένο",
        period: "/έτος",
        description: "Ιδανικό για franchise & μεγάλες ομάδες",
        feature1: "Διαχείριση 3+ εστιατορίων",
        feature2: "Όλα τα χαρακτηριστικά Pro",
        feature3: "Ευέλικτη τιμολόγηση ανά εστιατόριο",
        feature4: "Προσαρμοσμένο onboarding & υποστήριξη προτεραιότητας",
        feature5: "Πολύγλωσσα μενού για όλες τις τοποθεσίες",
        feature6: "Αποκλειστικός υπεύθυνος λογαριασμού",
        feature7: "Ιδανικό για franchise",
        buttonText: "Επικοινωνία Πωλήσεων",
      },
    },
    faqs: {
      tagline: "Έχετε Ερωτήσεις;",
      title: "Συχνές",
      titleHighlight: "Ερωτήσεις",
      subtitle:
        "Όλα όσα πρέπει να γνωρίζετε για το Restoria QR και τα ψηφιακά μενού",
      q1: {
        question: "Πώς μου εξοικονομεί χρήματα το Restoria QR;",
        answer:
          "Με το Restoria QR, δεν χρειάζεται ποτέ να ξαναεκτυπώσετε μενού. Κάθε φορά που αλλάζετε τιμή, προσθέτετε πιάτο ή ενημερώνετε τις προσφορές σας, το ψηφιακό σας μενού ενημερώνεται αμέσως — χωρίς επιπλέον κόστος. Εκτυπώστε μία φορά (μόνο τον QR κωδικό) και τελειώσατε για πάντα.",
      },
      q2: {
        question: "Ποιες γλώσσες υποστηρίζει το Restoria QR;",
        answer:
          "Το Restoria QR υποστηρίζει 10 γλώσσες: Αραβικά, Αγγλικά, Γαλλικά, Ισπανικά, Γερμανικά, Ιταλικά, Πορτογαλικά, Πολωνικά, Ολλανδικά και Ελληνικά. Οι πελάτες σας απλά πατούν για εναλλαγή γλώσσας — ιδανικό για τουριστικές περιοχές.",
      },
      q3: {
        question: "Πόσο γρήγορα μπορώ να ενημερώσω το μενού μου;",
        answer:
          "Αμέσως. Αλλάξτε μια τιμή, σημειώστε ένα είδος ως εξαντλημένο ή προσθέστε ένα νέο πιάτο — χρειάζονται μόνο δευτερόλεπτα. Μόλις αποθηκεύσετε, κάθε πελάτης που σκανάρει τον QR κωδικό σας βλέπει αμέσως το ενημερωμένο μενού.",
      },
      q4: {
        question: "Χρειάζεται οι πελάτες μου να κατεβάσουν εφαρμογή;",
        answer:
          "Όχι. Οι πελάτες απλά σκανάρουν τον QR κωδικό με την κάμερα του τηλεφώνου τους και το μενού ανοίγει απευθείας στο πρόγραμμα περιήγησης. Χωρίς λήψεις, χωρίς εγγραφές — απλά μια άμεση, ομαλή εμπειρία.",
      },
      q5: {
        question: "Υπάρχει δωρεάν πλάνο για να ξεκινήσω;",
        answer:
          "Ναι! Το δωρεάν πλάνο Starter σας επιτρέπει να δημιουργήσετε ένα βασικό μενού με έως 10 είδη και έναν QR κωδικό. Είναι ο τέλειος τρόπος να δοκιμάσετε το Restoria QR πριν αναβαθμίσετε.",
      },
      q6: {
        question: "Μπορώ να προσθέσω φωτογραφίες στα είδη του μενού μου;",
        answer:
          "Απολύτως. Ανεβάστε φωτογραφίες για οποιοδήποτε είδος μενού για να κάνετε τα πιάτα σας να φαίνονται ακαταμάχητα. Οι φωτογραφίες υψηλής ποιότητας βοηθούν τους πελάτες να αποφασίσουν γρηγορότερα.",
      },
    },
    cta: {
      title: "Ψηφιοποιούμε το Μενού σας για Εσάς",
      subtitle:
        "Έχετε χάρτινο μενού ή βιβλίο μενού; Στείλτε το μέσω email και η ομάδα μας θα το μετατρέψει σε ένα όμορφο ψηφιακό μενού — έτοιμο για QR κώδικες και άμεσες ενημερώσεις.",
      contactUs: "Επικοινωνήστε μαζί μας",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Αποθηκεύτηκε",
    changeSavedDescription: "Οι αλλαγές αποθηκεύτηκαν",
    save: "Αποθήκευση",
  },
  notFound: {
    title: "Η σελίδα δεν βρέθηκε",
    goBack: "Επιστροφή στην αρχική σελίδα",
  },
  errorPage: {
    title: "Προέκυψε Σφάλμα",
    description:
      "Ζητούμε συγγνώμη! Εάν το πρόβλημα επιμένει, επικοινωνήστε μαζί μας στο",
    tryAgain: "Δοκιμάστε Ξανά",
    goBack: "Επιστροφή στην αρχική σελίδα",
  },
  tags: {
    keto: "Κέτο",
    vegan: "Βίγκαν",
    vegetarian: "Χορτοφαγικό",
    glutenFree: "Χωρίς Γλουτένη",
    lactoseFree: "Χωρίς Λακτόζη",
    lowCarb: "Χαμηλών Υδατανθράκων",
    highProtein: "Υψηλής Πρωτεΐνης",
    lowFat: "Χαμηλών Λιπαρών",
    highFiber: "Υψηλών Ινών",
    sugarFree: "Χωρίς Ζάχαρη",
    organic: "Βιολογικό",
  },
  dishVariantForm: {
    variantName: "Όνομα Παραλλαγής",
    variantDescription: "Περιγραφή Παραλλαγής",
    priceInPLN: "Τιμή",
    variantNamePlaceholder: "Κουτί Combo",
    variantDescriptionPlaceholder:
      "Το κουτί combo περιλαμβάνει πατάτες και αναψυκτικό.",
  },
  addDishVariantButton: {
    edit: "Επεξεργασία",
    addVariant: "Προσθήκη Παραλλαγής",
    editVariant: "Επεξεργασία Παραλλαγής",
  },
  globalMetadata: {
    title: "Online Μενού για το Εστιατόριό σας",
    description:
      "Δημιουργήστε και προσαρμόστε online μενού και δημιουργήστε τους δικούς σας QR κώδικες για ευκολία και γρήγορη παραγγελία.",
    keywords: "μενού, εστιατόριο, online, QR, παραγγελίες, φαγητό",
    category: "Εστιατόριο",
    openGraph: {
      title: "Online Μενού για το Εστιατόριό σας",
      description:
        "Δημιουργήστε και προσαρμόστε online μενού και δημιουργήστε τους δικούς σας QR κώδικες.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - δημιουργήστε το online μενού σας",
      locale: "el_GR",
    },
    twitter: {
      title: "Online Μενού για το Εστιατόριό σας",
      description:
        "Δημιουργήστε και προσαρμόστε online μενού και δημιουργήστε τους δικούς σας QR κώδικες.",
    },
  },
  googleReviewGuideModal: {
    title: "Πώς να προσθέσετε σύνδεσμο κριτικής Google στο μενού σας;",
    step: "Βήμα {step}",
    description:
      "Δημιουργήστε έναν σύνδεσμο κριτικής Google για το εστιατόριό σας και προσθέστε τον στο μενού σας.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Βρείτε το εστιατόριό σας στο Google Maps",
      step2: "2. Κάντε κλικ στο 'Γράψτε κριτική'",
      step3:
        "3. Αντιγράψτε τον σύνδεσμο και επικολλήστε τον στο πεδίο 'Σύνδεσμος κριτικής Google'",
    },
    googleDashboard: {
      name: "Πίνακας ελέγχου Google My Business",
      step1: "Μεταβείτε στον πίνακα ελέγχου Google My Business",
      step2:
        "Αν έχετε πολλαπλές τοποθεσίες, επιλέξτε την τοποθεσία που θέλετε.",
      step3: "Κάντε κλικ στο 'Αρχική' στο αριστερό μενού",
      step4: "Κάντε κλικ στο 'Λάβετε περισσότερες κριτικές'",
      step5: "Αντιγράψτε τον σύνδεσμο από τη γραμμή διευθύνσεων.",
      step6: "Επικολλήστε τον σύνδεσμο στο πεδίο 'Σύνδεσμος κριτικής Google'",
    },
    ready: "Έτοιμο!",
  },
  socialMediaForm: {
    title: "Κοινωνικά Δίκτυα",
    facebookPlaceholder: "Σύνδεσμος Facebook",
    instagramPlaceholder: "Σύνδεσμος Instagram",
    googlePlaceholder: "Σύνδεσμος Κριτικής Google",
    save: "Αποθήκευση",
    description:
      "Προσθέστε συνδέσμους στα κοινωνικά σας δίκτυα για να αυξήσετε την εμβέλεια του εστιατορίου σας.",
    updatedToastTitle: "Οι σύνδεσμοι κοινωνικών δικτύων ενημερώθηκαν",
    updatedToastDescription:
      "Οι σύνδεσμοι κοινωνικών δικτύων ενημερώθηκαν επιτυχώς",
  },
  toastCommon: {
    errorTitle: "Σφάλμα",
    errorDescription: "Κάτι πήγε στραβά",
  },
  menuPrintCreator: {
    title: "Δημιουργός Κάρτας QR Κωδικού",
    socialMediaLabel: "Κοινωνικά Δίκτυα",
    socialMediaDescription:
      "Προσθέστε τα κοινωνικά σας δίκτυα στο μενού για να αυξήσετε τους ακολούθους σας.",
    instagramHandlePlaceholder: "Instagram Handle",
    facebookHandlePlaceholder: "Facebook Handle",
    wifiPasswordLabel: "Κωδικός Wifi",
    wifiPasswordDescription:
      "Αν έχετε κωδικό wifi, προσθέστε τον στο μενού για να διευκολύνετε τους πελάτες να συνδεθούν.",
    wifiPasswordPlaceholder: "Ο κωδικός wifi σας",
    restaurantNameLabel: "Προσθήκη Ονόματος Εστιατορίου",
    qrCodeEnabledLabel: "Συμπερίληψη Λογότυπου στον QR Κωδικό",
  },
  billing: {
    heading: "Χρεώσεις",
    description:
      "Διαχειριστείτε τις πληροφορίες χρέωσης και το πλάνο συνδρομής σας.",
    cancel: "Ακύρωση",
    areYouSureYouWantToCancelSubscription:
      "Είστε σίγουροι ότι θέλετε να ακυρώσετε τη συνδρομή σας;",
    sadToSeeYouGo:
      "Λυπούμαστε που φεύγετε :(, αν έχετε σχόλια που μπορούν να μας βοηθήσουν να βελτιωθούμε, γράψτε μας: support@restoriaqr.com",
    continue: "Συνέχεια",
    plan: "Πλάνο",
    trialDaysRemaining: "Δοκιμαστική περίοδος {{days}} ημερών",
    currentPeriod: "Τρέχουσα Περίοδος",
    nextBillingDate: "Επόμενη Ημερομηνία Χρέωσης",
    startedAt: "Μέλος Από",
    viewPlans: "Δείτε πλάνα",
    scheduleCancellation: "Προγραμματισμός Ακύρωσης",
    confirmCancellation: "Επιβεβαίωση Ακύρωσης",
    scheduling: "Προγραμματισμός...",
    cancellationNote:
      "Η συνδρομή σας θα παραμείνει ενεργή μέχρι το τέλος της τρέχουσας περιόδου χρέωσης.",
    cancellationScheduled: "Η ακύρωση προγραμματίστηκε",
    cancellationScheduledTitle: "Η ακύρωση προγραμματίστηκε",
    cancellationScheduledMessage:
      "Η συνδρομή σας έχει προγραμματιστεί για ακύρωση στις {{date}}",
    subscriptionPlan: "Πλάνο Συνδρομής",
    subscriptionDescription:
      "Online μενού και QR κωδικός για τους πελάτες σας να σκανάρουν.",
    youAreCurrentlyOn: {
      firstPart: "Το πλάνο σας: ",
      premium: "premium",
      free: "δωρεάν",
    },
    customerPortal: {
      goTo: "Μεταβείτε στην πύλη πελατών για να διαχειριστείτε τη συνδρομή σας.",
      description:
        "Δείτε ιστορικό πληρωμών, κατεβάστε τιμολόγια και διαχειριστείτε συνδρομές και μεθόδους πληρωμής.",
      title: "Πύλη πελατών",
    },
  },
  contactUsCard: {
    title:
      "Δώστε μας το τρέχον μενού σας και θα τα αναλάβουμε όλα—από το σχεδιασμό και την ενσωμάτωση έως τη ρύθμιση.",
    subtitle:
      "Η ομάδα μας είναι έτοιμη να σας βοηθήσει. Εμπιστευτείτε την υπηρεσία Menu QR Creator μας.",
    contactUs: "Επικοινωνήστε μαζί μας:",
  },
  affiliates: {
    title: "Συνεργάτες",
    description: "Διαχειριστείτε το σύστημα συνεργατών σας",
    comingSoon: "Έρχεται σύντομα!",
  },
  transactions: {
    heading: "Συναλλαγές",
    description: "Δείτε το ιστορικό πληρωμών και τα τιμολόγιά σας.",
    paymentHistory: "Ιστορικό Πληρωμών",
    historyDescription: "Όλες οι πληρωμές και τα τιμολόγιά σας από το Paddle.",
    date: "Ημερομηνία",
    invoice: "Τιμολόγιο",
    product: "Προϊόν",
    status: "Κατάσταση",
    amount: "Ποσό",
    noTransactions: "Δεν υπάρχουν συναλλαγές ακόμα",
    noTransactionsDescription:
      "Το ιστορικό πληρωμών σας θα εμφανιστεί εδώ μετά την πρώτη αγορά σας.",
  },
  notifications: {
    menuNotFound: "Το μενού δεν βρέθηκε",
    subscriptionCancelled: "Η συνδρομή ακυρώθηκε",
    subscriptionCancelledDescription:
      "Μη διστάσετε να μας δώσετε σχόλια! support@restoriaqr.com",
    somethingWentWrong: "Κάτι πήγε στραβά.",
    tryAgainLater: "Δοκιμάστε ξανά αργότερα.",
    dishSaved: "Το πιάτο αποθηκεύτηκε με επιτυχία",
    dishSavedDescription: "Το πιάτο σας ενημερώθηκε",
  },
  footer: {
    description:
      "Δημιουργήστε όμορφα ψηφιακά μενού και QR κώδικες για το εστιατόριό σας. Ο σύγχρονος τρόπος να προβάλετε τις προσφορές σας.",
    product: "Προϊόν",
    aboutUs: "Σχετικά με εμάς",
    whatWeDo: "Τι κάνουμε",
    contactUs: "Επικοινωνήστε μαζί μας",
    followUs: "Ακολουθήστε μας",
    legal: "Νομικά",
    privacyPolicy: "Πολιτική Απορρήτου",
    termsAndConditions: "Όροι & Προϋποθέσεις",
    refundPolicy: "Πολιτική Επιστροφών",
    discordCommunity: "Κοινότητα Discord",
    twitterPage: "Σελίδα Twitter",
    ventures: "Miłosz Jankiewicz ventures.",
    allRightsReserved:
      "© {{year}} Restoria QR. Με επιφύλαξη παντός δικαιώματος.",
  },
  paymentSuccess: {
    title: "Επιτυχής πληρωμή",
    message: "Επιτυχία! Η πληρωμή σας ολοκληρώθηκε και είστε έτοιμοι.",
    goToDashboard: "Μετάβαση στο πίνακα ελέγχου",
    poweredBy: "Με την υποστήριξη",
  },
  restaurantProfile: {
    allCategories: "Όλες οι Κατηγορίες",
    noDishes: "Δεν υπάρχουν διαθέσιμα πιάτα σε αυτή την κατηγορία.",
    welcomeMessage:
      "Καλώς ήρθατε στο εστιατόριό μας! Εξερευνήστε το νόστιμο μενού μας.",
  },
  dishDetails: {
    close: "Κλείσιμο",
    nutritionalInfo: "Διατροφικές Πληροφορίες",
    calories: "Θερμίδες",
    protein: "Πρωτεΐνη",
    carbs: "Υδατάνθρακες",
    fat: "Λιπαρά",
    weight: "Βάρος",
    ingredients: "Συστατικά",
    noAdditionalInfo: "Δεν υπάρχουν πρόσθετες πληροφορίες",
  },
  legal: {
    general: {
      lastUpdated: "Τελευταία ενημέρωση: 4 Φεβρουαρίου 2026",
      contactPhone: "Τηλέφωνο επικοινωνίας",
    },
    privacy: {
      title: "Πολιτική Απορρήτου",
      intro: {
        title: "1. Εισαγωγή",
        content:
          "Καλώς ήρθατε στο Restoria QR. Δεσμευόμαστε να προστατεύουμε τις προσωπικές σας πληροφορίες.",
      },
      sections: {
        infoCollect: {
          title: "2. Πληροφορίες που Συλλέγουμε",
          content: "Συλλέγουμε πληροφορίες που μας παρέχετε άμεσα...",
        },
        howUse: {
          title: "3. Πώς Χρησιμοποιούμε τις Πληροφορίες σας",
          content:
            "Χρησιμοποιούμε τις πληροφορίες σας για να παρέχουμε και να βελτιώνουμε τις υπηρεσίες μας...",
        },
        payment: {
          title: "4. Επεξεργασία Πληρωμών",
          content:
            "Όλες οι συναλλαγές πληρωμής επεξεργάζονται από την Paddle.com Market Limited...",
        },
        dataSharing: {
          title: "5. Κοινοποίηση Δεδομένων",
          content:
            "Μπορεί να μοιραστούμε τις πληροφορίες σας με παρόχους υπηρεσιών...",
        },
        retention: {
          title: "6. Διατήρηση Δεδομένων",
          content:
            "Διατηρούμε τις προσωπικές σας πληροφορίες όσο χρειάζεται...",
        },
        rights: {
          title: "7. Τα Δικαιώματά σας (GDPR)",
          content: "Αν είστε κάτοικος ΕΟΧ, έχετε συγκεκριμένα δικαιώματα...",
        },
        contact: {
          title: "13. Επικοινωνία",
          content:
            "Αν έχετε ερωτήσεις σχετικά με αυτή την Πολιτική Απορρήτου, επικοινωνήστε μαζί μας.",
        },
      },
    },
    terms: {
      title: "Όροι & Προϋποθέσεις",
      intro: {
        title: "1. Αποδοχή Όρων",
        content:
          "Χρησιμοποιώντας το Restoria QR, συμφωνείτε να δεσμεύεστε από αυτούς τους Όρους...",
      },
      sections: {
        desc: {
          title: "2. Περιγραφή Υπηρεσίας",
          content:
            "Το Restoria QR παρέχει ένα σύστημα διαχείρισης ψηφιακού μενού...",
        },
        account: {
          title: "3. Εγγραφή Λογαριασμού",
          content:
            "Για να χρησιμοποιήσετε την Υπηρεσία, πρέπει να παρέχετε ακριβείς πληροφορίες.",
        },
        payment: {
          title: "4. Συνδρομή και Πληρωμές",
          content:
            "Όλες οι πληρωμές επεξεργάζονται από την Paddle.com Market Limited.",
        },
        cancel: {
          title: "5. Ακύρωση και Επιστροφές",
          content: "Μπορείτε να ακυρώσετε τη συνδρομή σας οποιαδήποτε στιγμή.",
        },
        content: {
          title: "6. Περιεχόμενο Χρήστη",
          content:
            "Διατηρείτε όλα τα δικαιώματα στο περιεχόμενο που ανεβάζετε.",
        },
        termination: {
          title: "10. Τερματισμός",
          content:
            "Μπορούμε να αναστείλουμε τον λογαριασμό σας αμέσως αν παραβιάσετε αυτούς τους Όρους.",
        },
      },
    },
    refund: {
      title: "Πολιτική Επιστροφών",
      intro: {
        title: "1. Επισκόπηση",
        content:
          "Στο Restoria QR, θέλουμε να είστε απόλυτα ικανοποιημένοι. Όλες οι πληρωμές επεξεργάζονται από την Paddle.",
      },
      sections: {
        trial: {
          title: "2. Δωρεάν Δοκιμαστική Περίοδος",
          content: "Προσφέρουμε δωρεάν δοκιμή 7 ημερών για το πλάνο Starter.",
        },
        eligibility: {
          title: "3. Επιλεξιμότητα Επιστροφής",
          content:
            "Προσφέρουμε εγγύηση επιστροφής χρημάτων 14 ημερών για νέους συνδρομητές.",
        },
        request: {
          title: "4. Αίτηση Επιστροφής",
          content:
            "Επικοινωνήστε με την ομάδα υποστήριξης στο support@restoriaqr.com.",
        },
        processing: {
          title: "5. Επεξεργασία Επιστροφών",
          content:
            "Οι επιστροφές επεξεργάζονται μέσω Paddle σε 5-10 εργάσιμες ημέρες.",
        },
      },
    },
  },
};

export default messages;
