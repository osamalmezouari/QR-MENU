import { type Resources } from "../types";

const messages: Resources["common"] = {
  login: {
    title: "Entrar",
    emailLabel: "E-mail",
    passwordLabel: "Senha",
    submitButton: "Entrar",
    forgotPasswordButton: "Esqueceu sua senha?",
    registerButton: "Registrar",
  },
  register: {
    title: "Registrar",
    submitButton: "Registrar",
    loginButton: "Entrar",
    checkYourEmailForConfirmation: "Verifique seu e-mail para confirmação",
  },
  resetPassword: {
    title: "Redefinir Senha",
    emailLabel: "E-mail",
    resetButton: "Redefinir",
    checkYourEmailToReset: "Verifique seu e-mail para redefinir sua senha",
    checkYourEmail: "Verifique seu e-mail",
    passwordChangedSuccesfully: "Senha alterada com sucesso",
  },
  commonValidation: {
    required: "Este campo é obrigatório",
    email: "Este campo deve ser um endereço de e-mail válido",
    passwordConfirm: "As senhas devem coincidir",
  },
  common: {
    emailLabel: "E-mail",
    passwordLabel: "Senha",
    passwordConfirmLabel: "Confirmar senha",
    backButton: "Voltar",
    noTranslation: "Sem tradução",
    passwordSpecialCharacterValidation:
      "A senha deve conter um caractere especial",
    passwordLengthValidation: "A senha deve ter pelo menos 8 caracteres",
    passwordUppercaseValidation: "A senha deve conter uma letra maiúscula",
    passwordLowercaseValidation: "A senha deve conter uma letra minúscula",
    passwordConfirmationValidation: "As senhas devem coincidir",
    confirmYourEmail: "Confirme seu e-mail",
    cancel: "Cancel",
    loading: "Loading...",
    error: "Error",
    somethingWentWrong: "Something went wrong",
  },
  dashboard: {
    title: "Restaurantes",
    headingText: "Crie e gerencie seus restaurantes.",
    createMenu: "Criar Restaurante",
    noMenusCreated: "Nenhum Restaurante Criado",
    noMenusCreatedDescription: "Você ainda não criou nenhum restaurante",
    restaurantsUsed: "restaurantes",
    upgradePlan: "Atualizar Plano",
    subscribeToPlan: "Assinar um Plano",
    limitReached:
      "Você atingiu o limite de restaurantes do seu plano. Atualize para criar mais.",
    noSubscription:
      "Você precisa de uma assinatura ativa para criar restaurantes. Por favor, assine um plano.",
  },
  menuCard: {
    published: "Publicado",
    notPublished: "Não Publicado",
  },
  dashboardSidenav: {
    menus: "Restaurantes",
    billing: "Faturamento",
    transactions: "Transações",
    affiliates: "Afiliados",
    settings: "Configurações",
  },
  settingsPage: {
    headerDescription: "Gerencie as configurações da sua conta",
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
    header: "Criar",
    title: "Crie seu Restaurante",
  },
  editMenu: {
    header: "Editar",
    title: "Edite seu Restaurante",
  },
  menuOperations: {
    editMenu: "Editar Menu",
    deleteMenu: "Excluir Menu",
    areYouSureYouWantToDeleteThisMenu:
      "Tem certeza de que deseja excluir este menu?",
    itCannotBeUndone: "Esta operação não pode ser desfeita",
    cancel: "Cancelar",
    delete: "Excluir",
    open: "Abrir",
    menuDeleted: "Menu Excluído",
    menuDeletedDescription: "Seu menu foi excluído com sucesso",
  },
  addCategoryButton: {
    addCategory: "Adicionar Categoria",
    editCategory: "Editar Categoria",
    edit: "Editar",
  },
  addDishButton: {
    addDish: "Adicionar Prato",
    editDish: "Editar Prato",
    edit: "Editar",
  },
  categoryForm: {
    isVisible: "Visível no menu",
    save: "Salvar",
  },
  deleteDishButton: {
    delete: "Excluir",
    deleteDish: "Excluir Prato",
    areYouSureYouWantToDeleteThisDish:
      "Tem certeza de que deseja excluir este prato?",
    cancel: "Cancelar",
  },
  deleteVariantButton: {
    delete: "Excluir",
    deleteVariant: "Excluir Variante",
    areYouSureYouWantToDeleteThisVariant:
      "Tem certeza de que deseja excluir esta variante?",
    cancel: "Cancelar",
  },
  dishForm: {
    descriptionPlaceholder: "Pierogi russo com cebola frita e bacon.",
    dishName: "Nome do Prato",
    dishDescription: "Descrição do Prato",
    priceInPLN: "Preço",
    dishPhoto: "Foto do Prato",
    categoryLabel: "Categoria",
    macronutrientsButton: "Macronutrientes",
    calories: "Calorias",
    protein: "Proteínas (g)",
    carbs: "Carboidratos (g)",
    fat: "Gorduras (g)",
    weight: "Peso (g)",
    macronutrientsDescription:
      "Estes campos são opcionais. Seus clientes vão apreciar!",
    ingredientsLabel: "Ingredientes",
    ingredientsPlaceholder: "Digite para adicionar ingredientes...",
    addIngredient: "Adicionar",
    isVisible: "Visível no menu",
  },
  menuForm: {
    save: "Salvar",
    menuLogoImage: "Logo do Restaurante",
    backgroundImage: "Imagem de Fundo do Restaurante",
    nameOfRestaurant: "Nome do Restaurante",
    city: "Cidade",
    streetAndNumber: "Rua e Número",
    phoneNumber: "Número de Telefone",
    currencySymbol: "Símbolo da moeda",
  },
  userAccountNav: {
    dashboard: "Painel",
    settings: "Configurações",
    billing: "Faturamento",
    logout: "Sair",
  },
  navbar: {
    login: "Entrar",
    home: "Início",
    dashboard: "Painel",
    features: "Recursos",
    pricing: "Preços",
    faqs: "Perguntas Frequentes",
    contact: "Contato",
  },
  menuCreator: {
    changeLanguage: "Alterar Idioma",
    noDishes: "Sem Pratos",
    noDishesDescription: "Você ainda não criou pratos para esta categoria.",
    AddDishesToCategory: "Adicionar Pratos à Categoria",
    noCategory: "Sem Categoria",
    dishesList: "Lista de Pratos",
    categoryNotTranslated: "Categoria não traduzida",
    dishNotTranslated:
      "Prato não traduzido. Adicione traduções para todos os idiomas antes de publicar o menu.",
    variantsNotTranslated: "Uma das variantes não está traduzida",
    variantNotTranslated: "A variante não está traduzida",
    variants: "Variantes",
  },
  menuPdfGenerator: {
    menu: "MENU",
    generatePDFToPrint: "Gerar PDF para Impressão",
  },
  languageSelector: {
    saved: "Salvo",
    changesSaved: "As alterações foram salvas",
    save: "Salvar",
  },
  sidebar: {
    menu: "Menu",
    restaurant: "Restaurante",
    QRMenu: "Menu QR",
    edit: "Editar",
    restaurantMenu: "Menu do Restaurante",
    overview: "Visão Geral",
    menuEditor: "Editor de Menu",
    settings: "Configurações",
    backToDashboard: "Voltar ao Dashboard",
  },
  restaurantDashboard: {
    menuNotFound: "Menu Não Encontrado",
    restaurant: "Restaurante",
    publish: "Publicar",
    unpublish: "Despublicar",
    manageMenu: "Gerenciar Menu",
    settings: "Configurações",
    availableLanguages: "Idiomas disponíveis para o menu:",
    yourQRCode: "Seu Código QR",
    menuPreview: "Pré-visualização do Menu",

    menuPublished: "publicado",
    menuNotPublished: "não publicado",
    defaultLanguage: "Idioma padrão do menu",
    upgradeAccount: "Assine um plano para ativar seu menu",
    menuUnpublishedNotification: "O menu foi despublicado",
    menuUnpublishedNotificationDescription:
      "Seu menu foi despublicado. Os usuários não poderão ver seu menu.",
    menuPublishedNotification: "O menu foi publicado",
    menuPublishedNotificationDescription:
      "Seu menu foi publicado. Os usuários poderão ver seu menu.",
    viewQRCode: "Ver código QR",
    scanQRCode: "Escaneie este código QR para ver o menu",
    linkCopied: "Link copiado!",
    linkCopiedDesc: "URL do menu copiada para a área de transferência",
    copyLink: "Copiar link",
    qrDownloaded: "QR baixado!",
    qrDownloadedDesc: "Código QR salvo como PNG",
    downloadQR: "Baixar código QR",
    viewLiveMenu: "Ver seu menu ao vivo",
    editDishes: "Editar pratos e categorias",
  },
  languageToggle: {
    toggleLanguage: "Alternar Idioma",
  },
  imageUploadInput: {
    restore: "Restaurar",
  },
  cropImageModal: {
    adjustImage: "Ajustar Imagem",
    close: "Fechar",
  },
  colorModeToggle: {
    toggleTheme: "Alternar Tema",
    light: "Claro",
    dark: "Escuro",
    system: "Sistema",
  },
  landingPage: {
    backgroundAlt: "Imagem de fundo da página inicial",
    section1: {
      header: "Menu Online",
      headerHighlight: "Inovador",
      headerSuffix: "para o seu Restaurante",
      description:
        "Crie e personalize menus online e obtenha seus próprios códigos QR para proporcionar aos clientes conveniência e pedidos rápidos",
      getStarted: "Começar",
      learnMore: "Saiba Mais",
      featuredOn: "Destaque em",
      productHunt: "Product Hunt",
      heroImageAlt: "Imagem principal",
      credit: "Feito por",
    },
    section2: {
      showcaseAlt: "Imagem de demonstração",
      featuresTitle: "Nossos Recursos Poderosos...",
      restaurantSuccess: "O Sucesso do Seu Restaurante!",
      discoverWhy:
        "Descubra por que nosso projeto é a solução perfeita para o seu restaurante",
      createCustomize: "Criar e personalizar",
      onlineMenus: "menus online",
      onlineMenusDescription:
        "Crie menus online atraentes em poucos passos simples. Personalize-os de acordo com seu estilo e mudanças sazonais, sem necessidade de conhecimento técnico.",
      generateQR: "Gerar",
      qrCodes: "códigos QR",
      streamlinedOrders: "para pedidos simplificados",
      qrCodesDescription:
        "Gere códigos QR únicos que permitem aos seus clientes escanear o menu e fazer pedidos sem contato. Isso acelera o serviço e aumenta a segurança.",
      easyMenu: "Gerenciamento fácil de menu",
      priceManagement: "e preços",
      menuPriceManagementDescription:
        "Controle seu menu e preços de qualquer lugar. Atualize-os em tempo real, respondendo às mudanças de mercado e sazonais.",
      manageOnlineOrders: "Gerenciar pedidos online",
      manageOnlineOrdersDescription:
        "Ao coletar dados sobre pedidos e preferências dos clientes, você pode personalizar menus, ofertas promocionais e serviços de acordo com suas necessidades, gerando fidelidade e lucros.",
      enhanceCustomerService: "Melhorar o atendimento ao cliente",
      enhanceCustomerServiceDescription:
        "Melhore a qualidade do serviço com um menu online mais fácil e intuitivo. Seus clientes têm acesso mais rápido e personalizado aos pratos.",
      showcaseMobileAlt: "Imagem de demonstração móvel",
    },
    section3: {
      pricingTitle: "Planos de Preços",
      planPro: "Plano Pro",
      oneMonthFree: "(1 mês de teste grátis)",
      enterprise: "Empresarial",
      contactUs: "(Entre em contato)",
    },
    pricing: {
      toggle: {
        monthly: "Mensal",
        annually: "Anual",
      },
      standard: {
        name: "Padrão",
        description: "Inove sua experiência gastronômica com menus online.",
        feature1: "Criar menu para seu restaurante",
        feature2: "Mostrar macronutrientes, alérgenos e mais",
        feature3: "Traduções do menu",
      },
      enterprise: {
        name: "Empresarial",
        price: "Entre em contato",
        yearlyPrice: "Entre em contato",
        description:
          "Gerencie todos os restaurantes com nossos recursos poderosos e integrações.",
        feature1: "Domínio personalizado",
        feature2: "Marca personalizada",
        feature3: "Suporte 24/7",
        extraBenefits: "Tudo no plano gratuito, mais",
      },
    },
    // Novo conteúdo da página inicial
    hero: {
      title: "Menus QR Modernos",
      titleHighlight: "para Restaurantes",
      subtitle:
        "Suporte multilíngue. Zero custos de impressão. Atualizações instantâneas. Crie um menu que seus clientes escaneiam, leem no idioma deles e adoram.",
      saveMoney: "Economize Dinheiro",
      noPrintingCosts: "Sem mais custos de impressão",
      updateInstantly: "Atualização Instantânea",
      changePricesSeconds: "Altere preços e itens em segundos",
      excellentOn: "Excelente no",
      trustpilot: "Trustpilot",
    },
    howItWorks: {
      title: "Comece em 4 Passos Simples",
      step1: "Adicione seu Restaurante",
      step2: "Crie seu Menu",
      step3: "Imprima seu Código QR",
      step4: "Clientes Escaneiam e Pedem",
    },
    features: {
      tagline: "Por que Restoria QR",
      title: "Economize Tempo, Economize Dinheiro,",
      titleHighlight: "Alcance Todos",
      subtitle:
        "Três recursos poderosos que ajudam restaurantes a crescer de forma mais inteligente.",
      multiLanguage: {
        title: "Menus",
        titleSuffix: "Multilíngues",
        description:
          "Ofereça seu menu em 10 idiomas: árabe, inglês, francês, espanhol, alemão, italiano, português, polonês, holandês e grego. Turistas e locais podem ler seu menu no próprio idioma.",
      },
      zeroPrinting: {
        title: "Zero",
        titleSuffix: "Custos de Impressão",
        description:
          "Pare de reimprimir menus toda vez que os preços mudam. Atualize seu menu digital uma vez e cada cliente vê instantaneamente a versão mais recente.",
      },
      instantUpdates: {
        title: "Atualizações",
        titleSuffix: "Instantâneas",
        description:
          "Altere um prato, atualize um preço ou adicione uma foto — leva segundos. Clientes que escaneiam seu código QR sempre veem o menu mais atualizado.",
      },
    },
    showcase: {
      tagline: "Para Donos de Restaurantes",
      title: "Gerencie seu Restaurante de Forma mais Inteligente",
      description:
        "Pare de desperdiçar dinheiro com menus impressos que ficam desatualizados. Com o Restoria QR, você atualiza seu menu uma vez e cada cliente vê a versão mais recente — sem reimprimir.",
      feature1: "Atualize preços e itens instantaneamente",
      feature2: "Elimine custos de impressão para sempre",
      feature3: "10 Idiomas",
      feature4: "Sem App - Funciona em qualquer telefone",
    },
    newPricing: {
      tagline: "Planos de Preços",
      title: "Simples, Transparente",
      titleHighlight: "Preços",
      subtitle:
        "Escolha o plano que se adapta ao seu restaurante. Todos os planos incluem faturamento anual sem taxas ocultas.",
      discount: "-30%",
      mostPopular: "Mais Popular",
      paymentNote:
        "Pagamento via transferência bancária. Obtenha acesso instantâneo à sua conta com condições de pagamento flexíveis de 24 horas.",
      monthly: "Mensal",
      yearly: "Anual",
      perMonth: "/mês",
      savePercent: "Economize 29%",
      tax: "preço líquido",
      starter: {
        name: "Starter",
        subtitle: "1 Restaurante",
        originalPrice: "$99",
        price: "$69",
        monthlyPrice: "$8",
        period: "/ano",
        description: "Perfeito para restaurantes de uma única localização",
        feature1: "Gerencie 1 restaurante",
        feature2: "Menu QR digital com atualizações instantâneas",
        feature3: "Suporte multilíngue (10 idiomas)",
        feature4: "Categorias de menu e variantes de pratos",
        feature5: "Info nutricional e tags dietéticas",
        feature6: "Gere códigos QR e URL única do menu",
        feature7: "Publique/despublique menus quando quiser",
        buttonText: "Teste Grátis 7 Dias",
        buttonTextMonthly: "Teste Grátis 7 Dias",
      },
      pro: {
        name: "Pro",
        subtitle: "Até 3 Restaurantes",
        originalPrice: "$271",
        price: "$190",
        monthlyPrice: "$22",
        period: "/ano",
        description: "Ideal para grupos de restaurantes em crescimento",
        feature1: "Gerencie até 3 restaurantes",
        feature2: "Todos os recursos Starter por restaurante",
        feature3: "Painel multi-restaurante",
        feature4: "Suporte de integração personalizado",
        feature5: "Menus multilíngues por restaurante",
        feature6: "Geração de código QR por localização",
        feature7: "Suporte ao cliente prioritário",
        buttonText: "Escolher Pro",
      },
      business: {
        name: "Business",
        subtitle: "Mais de 3 Restaurantes",
        price: "Personalizado",
        period: "/ano",
        description: "Ideal para franquias e grandes grupos",
        feature1: "Gerencie 3+ restaurantes",
        feature2: "Todos os recursos Pro",
        feature3: "Preços flexíveis por restaurante",
        feature4: "Integração personalizada e suporte prioritário",
        feature5: "Menus multilíngues para todas as localizações",
        feature6: "Gerenciamento de conta dedicado",
        feature7: "Perfeito para franquias",
        buttonText: "Contatar Vendas",
      },
    },
    faqs: {
      tagline: "Tem Perguntas?",
      title: "Perguntas",
      titleHighlight: "Frequentes",
      subtitle:
        "Tudo o que você precisa saber sobre o Restoria QR e menus digitais",
      q1: {
        question: "Como o Restoria QR me economiza dinheiro?",
        answer:
          "Com o Restoria QR, você nunca mais precisa reimprimir menus. Toda vez que você altera um preço, adiciona um prato ou atualiza suas ofertas, seu menu digital é atualizado instantaneamente — sem custo adicional. Imprima uma vez (apenas seu código QR) e pronto para sempre.",
      },
      q2: {
        question: "Quais idiomas o Restoria QR suporta?",
        answer:
          "O Restoria QR suporta 10 idiomas: árabe, inglês, francês, espanhol, alemão, italiano, português, polonês, holandês e grego. Seus clientes simplesmente tocam para mudar de idioma — perfeito para áreas turísticas.",
      },
      q3: {
        question: "Quão rápido posso atualizar meu menu?",
        answer:
          "Instantaneamente. Altere um preço, marque um item como esgotado ou adicione um novo prato — leva apenas segundos. Assim que você salvar, cada cliente que escanear seu código QR vê o menu atualizado imediatamente.",
      },
      q4: {
        question: "Meus clientes precisam baixar um app?",
        answer:
          "Não. Os clientes simplesmente escaneiam seu código QR com a câmera do telefone e seu menu abre diretamente no navegador. Sem downloads, sem cadastros — apenas uma experiência instantânea e fluida.",
      },
      q5: {
        question: "Existe um plano gratuito para começar?",
        answer:
          "Sim! Nosso plano Starter gratuito permite criar um menu básico com até 10 itens e um código QR. É a maneira perfeita de experimentar o Restoria QR antes de fazer upgrade.",
      },
      q6: {
        question: "Posso adicionar fotos aos itens do menu?",
        answer:
          "Absolutamente. Faça upload de fotos para qualquer item do menu para tornar seus pratos irresistíveis. Imagens de alta qualidade ajudam os clientes a decidir mais rápido.",
      },
    },
    cta: {
      title: "Digitalizamos Seu Menu Para Você",
      subtitle:
        "Tem um menu em papel ou livro de menus? Envie-nos por e-mail e nossa equipe o transformará em um lindo menu digital — pronto para códigos QR e atualizações instantâneas.",
      contactUs: "Entre em Contato",
    },
  },
  defaultLanguageSelector: {
    changeSavedTitle: "Salvo",
    changeSavedDescription: "As alterações foram salvas",
    save: "Salvar",
  },
  notFound: {
    title: "Página não encontrada",
    goBack: "Voltar à página principal",
  },
  errorPage: {
    title: "Ocorreu um Erro",
    description:
      "Pedimos desculpas! Se o problema persistir, entre em contato conosco em",
    tryAgain: "Tentar Novamente",
    goBack: "Voltar à página principal",
  },
  tags: {
    keto: "Keto",
    vegan: "Vegano",
    vegetarian: "Vegetariano",
    glutenFree: "Sem Glúten",
    lactoseFree: "Sem Lactose",
    lowCarb: "Baixo Carb",
    highProtein: "Alto em Proteína",
    lowFat: "Baixo em Gordura",
    highFiber: "Alto em Fibra",
    sugarFree: "Sem Açúcar",
    organic: "Orgânico",
  },
  dishVariantForm: {
    variantName: "Nome da Variante",
    variantDescription: "Descrição da Variante",
    priceInPLN: "Preço",
    variantNamePlaceholder: "Combo",
    variantDescriptionPlaceholder:
      "O combo inclui batatas fritas e uma bebida.",
  },
  addDishVariantButton: {
    edit: "Editar",
    addVariant: "Adicionar Variante",
    editVariant: "Editar Variante",
  },
  globalMetadata: {
    title: "Menu Online para seu Restaurante",
    description:
      "Crie e personalize menus online e gere seus próprios códigos QR para proporcionar aos clientes conveniência e pedidos rápidos.",
    keywords:
      "menu, restaurante, online, QR, pedidos, comida, restaurantes, gastronomia",
    category: "Restaurante",
    openGraph: {
      title: "Menu Online para seu Restaurante",
      description:
        "Crie e personalize menus online e gere seus próprios códigos QR para proporcionar aos clientes conveniência e pedidos rápidos.",
      type: "website",
      url: "https://www.restoriaqr.com/",
      image: "https://www.restoriaqr.com/og-image.png",
      siteName: "Restoria QR - crie seu menu online",
      locale: "pt_BR",
    },
    twitter: {
      title: "Menu Online para seu Restaurante",
      description:
        "Crie e personalize menus online e gere seus próprios códigos QR para proporcionar aos clientes conveniência e pedidos rápidos.",
    },
  },
  googleReviewGuideModal: {
    title: "Como adicionar um link de avaliação do Google ao seu menu?",
    step: "Passo {step}",
    description:
      "Crie um link de avaliação do Google para seu restaurante e adicione-o ao seu menu. Assim, seus clientes poderão deixar uma avaliação do seu restaurante no Google.",
    googleMaps: {
      name: "Google Maps",
      step1: "1. Encontre seu restaurante no Google Maps",
      step2: "2. Clique em 'Escrever uma avaliação'",
      step3:
        "3. Copie o link da barra de endereços e cole no campo 'Link de Avaliação do Google' na aba 'Restaurante' do editor de menu",
    },
    googleDashboard: {
      name: "Painel do Google Meu Negócio",
      step1: "Vá para o painel do Google Meu Negócio",
      step2:
        "Se você tem várias localizações, selecione a localização à qual deseja adicionar um link de avaliação.",
      step3: "Clique em 'Início' no menu à esquerda",
      step4: "Clique em 'Obter mais avaliações'",
      step5: "Copie o link da barra de endereços. ",
      step6:
        "Cole o link no campo 'Link de Avaliação do Google' na aba 'Restaurante' do editor de menu",
    },
    ready: "Pronto!",
  },
  socialMediaForm: {
    title: "Redes Sociais",
    facebookPlaceholder: "Link do Facebook",
    instagramPlaceholder: "Link do Instagram",
    googlePlaceholder: "Link de Avaliação do Google",
    save: "Salvar",
    description:
      "Adicione links para suas redes sociais para aumentar o alcance do seu restaurante.",
    updatedToastTitle: "Links de redes sociais atualizados",
    updatedToastDescription:
      "Seus links de redes sociais foram atualizados com sucesso",
  },
  toastCommon: {
    errorTitle: "Erro",
    errorDescription: "Algo deu errado",
  },
  menuPrintCreator: {
    title: "Criador de Cartão de Código QR",
    socialMediaLabel: "Redes Sociais",
    socialMediaDescription:
      "Adicione suas contas de redes sociais ao seu menu para aumentar seus seguidores.",
    instagramHandlePlaceholder: "Usuário do Instagram",
    facebookHandlePlaceholder: "Usuário do Facebook",
    wifiPasswordLabel: "Senha do Wi-Fi",
    wifiPasswordDescription:
      "Se você tem uma senha de Wi-Fi, adicione-a ao seu menu para facilitar a conexão dos seus clientes.",
    wifiPasswordPlaceholder: "Sua senha de Wi-Fi",
    restaurantNameLabel: "Adicionar Nome do Restaurante",
    qrCodeEnabledLabel: "Incluir Logo no Código QR",
  },
  billing: {
    heading: "Faturamento",
    description:
      "Gerencie suas informações de faturamento e plano de assinatura.",
    cancel: "Cancelar",
    areYouSureYouWantToCancelSubscription:
      "Tem certeza de que deseja cancelar sua assinatura?",
    sadToSeeYouGo:
      "Ficamos tristes em ver você partir :(, se você tiver algum feedback que possa nos ajudar a melhorar, escreva para: support@restoriaqr.com",
    continue: "Continuar",
    plan: "Plano",
    trialDaysRemaining: "Teste de {{days}} dias",
    currentPeriod: "Período Atual",
    nextBillingDate: "Próxima Data de Faturamento",
    startedAt: "Membro Desde",
    viewPlans: "Ver Planos",
    scheduleCancellation: "Agendar Cancelamento",
    confirmCancellation: "Confirmar Cancelamento",
    scheduling: "Agendando...",
    cancellationNote:
      "Sua assinatura permanecerá ativa até o final do período de faturamento atual.",
    cancellationScheduled: "Cancelamento Agendado",
    cancellationScheduledTitle: "Cancelamento Agendado",
    cancellationScheduledMessage:
      "Sua assinatura está agendada para ser cancelada em {{date}}",
    subscriptionPlan: "Plano de Assinatura",
    subscriptionDescription:
      "Menu online e código QR para seus clientes escanearem.",
    youAreCurrentlyOn: {
      firstPart: "Seu plano: ",
      premium: "premium",
      free: "gratuito",
    },
    customerPortal: {
      goTo: "Vá ao seu portal do cliente para gerenciar sua assinatura.",
      description:
        "Visualize histórico de pagamentos, baixe faturas e gerencie assinaturas e métodos de pagamento.",
      title: "Portal do Cliente",
    },
  },
  contactUsCard: {
    title: `Forneça-nos seu menu atual e cuidaremos de tudo — do design e integração à configuração.`,
    subtitle:
      "Nossa equipe está pronta para ajudá-lo. Confie em nosso serviço de Criador de Menu QR; faremos tudo por você, criando a experiência de menu definitiva com integração QR perfeita e atualizações em tempo real.",
    contactUs: "Entre em contato:",
  },
  affiliates: {
    title: "Afiliados",
    description: "Gerencie seu sistema de afiliados",
    comingSoon: "Em breve!",
  },
  transactions: {
    heading: "Transações",
    description: "Visualize seu histórico de pagamentos e faturas.",
    paymentHistory: "Histórico de Pagamentos",
    historyDescription: "Todos os seus pagamentos e faturas do Paddle.",
    date: "Data",
    invoice: "Fatura",
    product: "Produto",
    status: "Status",
    amount: "Valor",
    noTransactions: "Nenhuma transação ainda",
    noTransactionsDescription:
      "Seu histórico de pagamentos aparecerá aqui após sua primeira compra.",
  },
  notifications: {
    menuNotFound: "Menu não encontrado",
    subscriptionCancelled: "Assinatura cancelada",
    subscriptionCancelledDescription:
      "Sinta-se à vontade para nos dar feedback sobre como podemos melhorar! support@restoriaqr.com",
    somethingWentWrong: "Algo deu errado.",
    tryAgainLater: "Tente novamente mais tarde.",
    dishSaved: "Prato salvo com sucesso",
    dishSavedDescription: "Seu prato foi atualizado",
  },
  footer: {
    description:
      "Crie menus digitais lindos e códigos QR para o seu restaurante. A forma moderna de apresentar suas ofertas.",
    product: "Produto",
    aboutUs: "Sobre nós",
    whatWeDo: "O que fazemos",
    contactUs: "Entre em contato",
    followUs: "Siga-nos",
    legal: "Legal",
    privacyPolicy: "Política de Privacidade",
    termsAndConditions: "Termos e Condições",
    refundPolicy: "Política de Reembolso",
    discordCommunity: "Comunidade do Discord",
    twitterPage: "Página do Twitter",
    ventures: "Miłosz Jankiewicz ventures.",
    allRightsReserved: "© {{year}} Restoria QR. Todos os direitos reservados.",
  },
  paymentSuccess: {
    title: "Pagamento bem-sucedido",
    message: "Sucesso! Seu pagamento foi concluído e está tudo pronto.",
    goToDashboard: "Ir para o painel",
    poweredBy: "Desenvolvido por",
  },
  restaurantProfile: {
    allCategories: "Todas as Categorias",
    noDishes: "Nenhum prato disponível nesta categoria.",
    welcomeMessage:
      "Bem-vindo ao nosso restaurante! Explore nosso delicioso cardápio.",
  },
  dishDetails: {
    close: "Fechar",
    nutritionalInfo: "Informação Nutricional",
    calories: "Calorias",
    protein: "Proteínas",
    carbs: "Carboidratos",
    fat: "Gorduras",
    weight: "Peso",
    ingredients: "Ingredientes",
    noAdditionalInfo: "Nenhuma informação adicional disponível",
  },
  legal: {
    general: {
      lastUpdated: "Última atualização: 4 de fevereiro de 2026",
      contactPhone: "Telefone de contato",
    },
    privacy: {
      title: "Política de Privacidade",
      intro: {
        title: "1. Introdução",
        content:
          "Bem-vindo ao Restoria QR. Estamos comprometidos em proteger suas informações pessoais.",
      },
      sections: {
        infoCollect: {
          title: "2. Informações que Coletamos",
          content: "Coletamos informações que você nos fornece diretamente...",
        },
        howUse: {
          title: "3. Como Usamos Suas Informações",
          content:
            "Usamos suas informações para fornecer e melhorar nossos serviços...",
        },
        payment: {
          title: "4. Processamento de Pagamentos",
          content:
            "Todas as transações de pagamento são processadas pela Paddle.com Market Limited...",
        },
        dataSharing: {
          title: "5. Compartilhamento de Dados",
          content:
            "Podemos compartilhar suas informações com provedores de serviços...",
        },
        retention: {
          title: "6. Retenção de Dados",
          content: "Retemos suas informações pessoais pelo tempo necessário...",
        },
        rights: {
          title: "7. Seus Direitos (LGPD)",
          content:
            "Se você é residente no EEE, você tem direitos específicos...",
        },
        contact: {
          title: "13. Contato",
          content:
            "Se você tiver dúvidas sobre esta Política de Privacidade, entre em contato.",
        },
      },
    },
    terms: {
      title: "Termos e Condições",
      intro: {
        title: "1. Aceitação dos Termos",
        content:
          "Ao acessar ou usar o Restoria QR, você concorda em estar vinculado a estes Termos...",
      },
      sections: {
        desc: {
          title: "2. Descrição do Serviço",
          content:
            "Restoria QR fornece um sistema de gerenciamento de menu digital...",
        },
        account: {
          title: "3. Registro de Conta",
          content:
            "Para usar o Serviço, você deve fornecer informações precisas.",
        },
        payment: {
          title: "4. Assinatura e Pagamentos",
          content:
            "Todos os pagamentos são processados pela Paddle.com Market Limited.",
        },
        cancel: {
          title: "5. Cancelamento e Reembolsos",
          content: "Você pode cancelar sua assinatura a qualquer momento.",
        },
        content: {
          title: "6. Conteúdo do Usuário",
          content: "Você mantém todos os direitos sobre o conteúdo que envia.",
        },
        termination: {
          title: "10. Rescisão",
          content:
            "Podemos suspender sua conta imediatamente se você violar estes Termos.",
        },
      },
    },
    refund: {
      title: "Política de Reembolso",
      intro: {
        title: "1. Visão Geral",
        content:
          "No Restoria QR, queremos que você esteja completamente satisfeito. Todos os pagamentos são processados pela Paddle.",
      },
      sections: {
        trial: {
          title: "2. Período de Teste Gratuito",
          content:
            "Oferecemos um teste gratuito de 7 dias para o plano Starter.",
        },
        eligibility: {
          title: "3. Elegibilidade para Reembolso",
          content:
            "Oferecemos uma garantia de reembolso de 14 dias para novos assinantes.",
        },
        request: {
          title: "4. Como Solicitar Reembolso",
          content:
            "Entre em contato com nossa equipe de suporte em support@restoriaqr.com.",
        },
        processing: {
          title: "5. Processamento de Reembolsos",
          content:
            "Os reembolsos são processados via Paddle em 5-10 dias úteis.",
        },
      },
    },
  },
};

export default messages;
