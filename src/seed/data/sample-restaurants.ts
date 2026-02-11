/**
 * Sample restaurant data for automated seeding
 * Includes multiple restaurant types with complete menus
 */

import { RestaurantSeedData, BusinessHourInput } from "../types";

// Helper to generate standard business hours
const generateBusinessHours = (
  openTime: string = "11:00",
  closeTime: string = "22:00",
  closedDays: number[] = [],
): BusinessHourInput[] => {
  return Array.from({ length: 7 }, (_, dayOfWeek) => ({
    dayOfWeek,
    openTime: closedDays.includes(dayOfWeek) ? null : openTime,
    closeTime: closedDays.includes(dayOfWeek) ? null : closeTime,
    isClosed: closedDays.includes(dayOfWeek),
  }));
};

// Sample Italian Restaurant
export const italianRestaurant: RestaurantSeedData = {
  name: "Bella Napoli",
  address: "123 Main Street",
  city: "New York",
  contactPhoneNumber: "+1 (555) 123-4567",
  currencySymbol: "$",
  socials: {
    facebookUrl: "https://facebook.com/bellanapoli",
    instagramUrl: "https://instagram.com/bellanapoli",
    googleReviewUrl: "https://g.page/bellanapoli/review",
  },
  deliveryPrice: 599, // $5.99
  businessHours: generateBusinessHours("11:00", "23:00", [1]), // Closed Mondays
  supportedLanguages: ["en", "pl"],
  defaultLanguage: "en",
  logoImage: {
    type: "logo",
    source: "url",
    value: "https://example.com/sample-logos/italian-logo.png",
  },
  coverImage: {
    type: "cover",
    source: "url",
    value: "https://example.com/sample-covers/italian-cover.png",
  },
  categories: [
    {
      translations: [
        { languageCode: "en", name: "Antipasti" },
        { languageCode: "pl", name: "Przystawki" },
      ],
      isVisible: true,
    },
    {
      translations: [
        { languageCode: "en", name: "Pizza" },
        { languageCode: "pl", name: "Pizza" },
      ],
      isVisible: true,
    },
    {
      translations: [
        { languageCode: "en", name: "Pasta" },
        { languageCode: "pl", name: "Makarony" },
      ],
      isVisible: true,
    },
    {
      translations: [
        { languageCode: "en", name: "Main Courses" },
        { languageCode: "pl", name: "Dania Główne" },
      ],
      isVisible: true,
    },
    {
      translations: [
        { languageCode: "en", name: "Desserts" },
        { languageCode: "pl", name: "Desery" },
      ],
      isVisible: true,
    },
    {
      translations: [
        { languageCode: "en", name: "Beverages" },
        { languageCode: "pl", name: "Napoje" },
      ],
      isVisible: true,
    },
  ],
  dishes: [
    // Antipasti
    {
      price: 1299,
      categoryName: "Antipasti",
      translations: [
        {
          languageCode: "en",
          name: "Bruschetta",
          description:
            "Grilled bread topped with fresh tomatoes, garlic, basil, and extra virgin olive oil",
          ingredients: [
            "ciabatta bread",
            "tomatoes",
            "garlic",
            "basil",
            "olive oil",
          ],
        },
        {
          languageCode: "pl",
          name: "Bruschetta",
          description:
            "Grzanka z świeżymi pomidorami, czosnkiem, bazylią i oliwą z oliwek",
          ingredients: [
            "chleb ciabatta",
            "pomidory",
            "czosnek",
            "bazylia",
            "oliwa z oliwek",
          ],
        },
      ],
      carbohydrates: 45,
      fats: 12,
      protein: 8,
      calories: 320,
      isVisible: true,
    },
    {
      price: 1599,
      categoryName: "Antipasti",
      translations: [
        {
          languageCode: "en",
          name: "Caprese Salad",
          description:
            "Fresh mozzarella, tomatoes, and basil drizzled with balsamic glaze",
          ingredients: [
            "mozzarella",
            "tomatoes",
            "basil",
            "balsamic glaze",
            "olive oil",
          ],
        },
        {
          languageCode: "pl",
          name: "Sałatka Caprese",
          description:
            "Świeża mozzarella, pomidory i bazylia skropione glazurą balsamiczną",
          ingredients: [
            "mozzarella",
            "pomidory",
            "bazylia",
            "glazura balsamiczna",
            "oliwa z oliwek",
          ],
        },
      ],
      carbohydrates: 12,
      fats: 22,
      protein: 18,
      calories: 290,
      isVisible: true,
    },
    // Pizza
    {
      price: 1899,
      categoryName: "Pizza",
      translations: [
        {
          languageCode: "en",
          name: "Margherita",
          description:
            "Classic pizza with tomato sauce, fresh mozzarella, and basil",
          ingredients: [
            "pizza dough",
            "tomato sauce",
            "mozzarella",
            "basil",
            "olive oil",
          ],
        },
        {
          languageCode: "pl",
          name: "Margherita",
          description:
            "Klasyczna pizza z sosem pomidorowym, świeżą mozzarellą i bazylią",
          ingredients: [
            "ciasto na pizzę",
            "sos pomidorowy",
            "mozzarella",
            "bazylia",
            "oliwa z oliwek",
          ],
        },
      ],
      carbohydrates: 85,
      fats: 24,
      protein: 28,
      calories: 650,
      isVisible: true,
    },
    {
      price: 2299,
      categoryName: "Pizza",
      translations: [
        {
          languageCode: "en",
          name: "Pepperoni",
          description: "Tomato sauce, mozzarella, and spicy pepperoni slices",
          ingredients: [
            "pizza dough",
            "tomato sauce",
            "mozzarella",
            "pepperoni",
          ],
        },
        {
          languageCode: "pl",
          name: "Pepperoni",
          description:
            "Sos pomidorowy, mozzarella i pikantne plastry pepperoni",
          ingredients: [
            "ciasto na pizzę",
            "sos pomidorowy",
            "mozzarella",
            "pepperoni",
          ],
        },
      ],
      carbohydrates: 82,
      fats: 32,
      protein: 35,
      calories: 720,
      isVisible: true,
    },
    {
      price: 2499,
      categoryName: "Pizza",
      translations: [
        {
          languageCode: "en",
          name: "Quattro Formaggi",
          description:
            "Four cheese pizza with mozzarella, gorgonzola, parmesan, and ricotta",
          ingredients: [
            "pizza dough",
            "mozzarella",
            "gorgonzola",
            "parmesan",
            "ricotta",
          ],
        },
        {
          languageCode: "pl",
          name: "Quattro Formaggi",
          description:
            "Pizza cztery sery: mozzarella, gorgonzola, parmezan i ricotta",
          ingredients: [
            "ciasto na pizzę",
            "mozzarella",
            "gorgonzola",
            "parmezan",
            "ricotta",
          ],
        },
      ],
      carbohydrates: 78,
      fats: 42,
      protein: 38,
      calories: 780,
      isVisible: true,
    },
    // Pasta
    {
      price: 2199,
      categoryName: "Pasta",
      translations: [
        {
          languageCode: "en",
          name: "Spaghetti Carbonara",
          description:
            "Classic Roman pasta with eggs, pecorino cheese, guanciale, and black pepper",
          ingredients: [
            "spaghetti",
            "eggs",
            "pecorino cheese",
            "guanciale",
            "black pepper",
          ],
        },
        {
          languageCode: "pl",
          name: "Spaghetti Carbonara",
          description:
            "Klasyczny rzymski makaron z jajkami, serem pecorino, guanciale i pieprzem",
          ingredients: [
            "spaghetti",
            "jajka",
            "ser pecorino",
            "guanciale",
            "czarny pieprz",
          ],
        },
      ],
      carbohydrates: 95,
      fats: 38,
      protein: 32,
      calories: 780,
      isVisible: true,
    },
    {
      price: 1999,
      categoryName: "Pasta",
      translations: [
        {
          languageCode: "en",
          name: "Penne Arrabbiata",
          description:
            "Penne pasta in a spicy tomato sauce with garlic and chili",
          ingredients: [
            "penne",
            "tomato sauce",
            "garlic",
            "chili flakes",
            "parsley",
          ],
        },
        {
          languageCode: "pl",
          name: "Penne Arrabbiata",
          description:
            "Makaron penne w pikantnym sosie pomidorowym z czosnkiem i chili",
          ingredients: [
            "penne",
            "sos pomidorowy",
            "czosnek",
            "płatki chili",
            "pietruszka",
          ],
        },
      ],
      carbohydrates: 88,
      fats: 18,
      protein: 16,
      calories: 580,
      isVisible: true,
    },
    {
      price: 2399,
      categoryName: "Pasta",
      translations: [
        {
          languageCode: "en",
          name: "Fettuccine Alfredo",
          description:
            "Creamy pasta with butter, heavy cream, and parmesan cheese",
          ingredients: [
            "fettuccine",
            "butter",
            "heavy cream",
            "parmesan",
            "nutmeg",
          ],
        },
        {
          languageCode: "pl",
          name: "Fettuccine Alfredo",
          description: "Kremowy makaron z masłem, śmietanką i serem parmezan",
          ingredients: [
            "fettuccine",
            "masło",
            "śmietanka",
            "parmezan",
            "gałka muszkatołowa",
          ],
        },
      ],
      carbohydrates: 92,
      fats: 48,
      protein: 28,
      calories: 850,
      isVisible: true,
    },
    // Main Courses
    {
      price: 3299,
      categoryName: "Main Courses",
      translations: [
        {
          languageCode: "en",
          name: "Chicken Parmigiana",
          description:
            "Breaded chicken breast topped with marinara sauce and melted mozzarella",
          ingredients: [
            "chicken breast",
            "breadcrumbs",
            "tomato sauce",
            "mozzarella",
            "parmesan",
          ],
        },
        {
          languageCode: "pl",
          name: "Kurczak Parmigiana",
          description:
            "Panierowana pierś z kurczaka z sosem marinara i roztopioną mozzarellą",
          ingredients: [
            "pierś z kurczaka",
            "bukiet panierki",
            "sos pomidorowy",
            "mozzarella",
            "parmezan",
          ],
        },
      ],
      carbohydrates: 48,
      fats: 32,
      protein: 65,
      calories: 720,
      isVisible: true,
    },
    {
      price: 4599,
      categoryName: "Main Courses",
      translations: [
        {
          languageCode: "en",
          name: "Osso Buco",
          description:
            "Braised veal shanks in white wine and broth with vegetables",
          ingredients: [
            "veal shanks",
            "white wine",
            "vegetable broth",
            "onions",
            "carrots",
            "celery",
          ],
        },
        {
          languageCode: "pl",
          name: "Osso Buco",
          description:
            "Duszona golonka cielęca w białym winie i bulionie z warzywami",
          ingredients: [
            "golonka cielęca",
            "białe wino",
            "bulion warzywny",
            "cebula",
            "marchew",
            "seler",
          ],
        },
      ],
      carbohydrates: 22,
      fats: 28,
      protein: 85,
      calories: 680,
      isVisible: true,
    },
    // Desserts
    {
      price: 899,
      categoryName: "Desserts",
      translations: [
        {
          languageCode: "en",
          name: "Tiramisu",
          description:
            "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone cream",
          ingredients: [
            "ladyfingers",
            "espresso",
            "mascarpone",
            "eggs",
            "cocoa powder",
          ],
        },
        {
          languageCode: "pl",
          name: "Tiramisu",
          description:
            "Klasyczny włoski deser z biszkoptami nasączonymi kawą i kremem mascarpone",
          ingredients: [
            "biszkopty",
            "espresso",
            "mascarpone",
            "jajka",
            "kakao",
          ],
        },
      ],
      carbohydrates: 58,
      fats: 32,
      protein: 12,
      calories: 520,
      isVisible: true,
    },
    {
      price: 799,
      categoryName: "Desserts",
      translations: [
        {
          languageCode: "en",
          name: "Panna Cotta",
          description: "Silky smooth vanilla custard with berry compote",
          ingredients: [
            "heavy cream",
            "sugar",
            "vanilla",
            "gelatin",
            "mixed berries",
          ],
        },
        {
          languageCode: "pl",
          name: "Panna Cotta",
          description: "Kremowy waniliowy budyń z kompotem z owoców jagodowych",
          ingredients: [
            "śmietanka",
            "cukier",
            "wanilia",
            "żelatyna",
            "owoce jagodowe",
          ],
        },
      ],
      carbohydrates: 42,
      fats: 28,
      protein: 6,
      calories: 380,
      isVisible: true,
    },
    // Beverages
    {
      price: 399,
      categoryName: "Beverages",
      translations: [
        {
          languageCode: "en",
          name: "San Pellegrino",
          description: "Sparkling mineral water",
          ingredients: [],
        },
        {
          languageCode: "pl",
          name: "San Pellegrino",
          description: "Musująca woda mineralna",
          ingredients: [],
        },
      ],
      carbohydrates: 0,
      fats: 0,
      protein: 0,
      calories: 0,
      isVisible: true,
    },
    {
      price: 599,
      categoryName: "Beverages",
      translations: [
        {
          languageCode: "en",
          name: "Italian Red Wine",
          description: "Chianti Classico DOCG",
          ingredients: [],
        },
        {
          languageCode: "pl",
          name: "Włoskie Czerwone Wino",
          description: "Chianti Classico DOCG",
          ingredients: [],
        },
      ],
      carbohydrates: 4,
      fats: 0,
      protein: 0,
      calories: 125,
      isVisible: true,
    },
  ],
  isPublished: true,
};

// Sample Asian Fusion Restaurant
export const asianFusionRestaurant: RestaurantSeedData = {
  name: "Dragon Garden",
  address: "456 Asian Avenue",
  city: "Los Angeles",
  contactPhoneNumber: "+1 (555) 987-6543",
  currencySymbol: "$",
  socials: {
    facebookUrl: "https://facebook.com/dragongarden",
    instagramUrl: "https://instagram.com/dragongarden",
  },
  deliveryPrice: 399,
  businessHours: generateBusinessHours("11:30", "22:00", []),
  supportedLanguages: ["en", "pl"],
  defaultLanguage: "en",
  categories: [
    {
      translations: [
        { languageCode: "en", name: "Appetizers" },
        { languageCode: "pl", name: "Przekąski" },
      ],
    },
    {
      translations: [
        { languageCode: "en", name: "Soups" },
        { languageCode: "pl", name: "Zupy" },
      ],
    },
    {
      translations: [
        { languageCode: "en", name: "Rice & Noodles" },
        { languageCode: "pl", name: "Ryż i Makaron" },
      ],
    },
    {
      translations: [
        { languageCode: "en", name: "Curries" },
        { languageCode: "pl", name: "Curry" },
      ],
    },
    {
      translations: [
        { languageCode: "en", name: "Chef's Specials" },
        { languageCode: "pl", name: "Specjały Szefa" },
      ],
    },
  ],
  dishes: [
    {
      price: 799,
      categoryName: "Appetizers",
      translations: [
        {
          languageCode: "en",
          name: "Spring Rolls",
          description: "Crispy vegetable spring rolls with sweet chili sauce",
          ingredients: [
            "cabbage",
            "carrots",
            "mushrooms",
            "glass noodles",
            "sweet chili sauce",
          ],
        },
        {
          languageCode: "pl",
          name: "Sajgonki",
          description: "Chrupiące warzywne sajgonki z sosem słodko-pikantnym",
          ingredients: [
            "kapusta",
            "marchew",
            "grzyby",
            "makaron ryżowy",
            "sos słodko-pikantny",
          ],
        },
      ],
      carbohydrates: 38,
      fats: 18,
      protein: 8,
      calories: 320,
    },
    {
      price: 1099,
      categoryName: "Appetizers",
      translations: [
        {
          languageCode: "en",
          name: "Edamame",
          description: "Steamed soybeans with sea salt",
          ingredients: ["edamame", "sea salt"],
        },
        {
          languageCode: "pl",
          name: "Edamame",
          description: "Gotowane ziarna soi z solą morską",
          ingredients: ["edamame", "sól morska"],
        },
      ],
      carbohydrates: 18,
      fats: 8,
      protein: 22,
      calories: 190,
    },
    {
      price: 599,
      categoryName: "Soups",
      translations: [
        {
          languageCode: "en",
          name: "Miso Soup",
          description:
            "Traditional Japanese soup with tofu, seaweed, and green onions",
          ingredients: [
            "miso paste",
            "tofu",
            "wakame seaweed",
            "green onions",
            "dashi",
          ],
        },
        {
          languageCode: "pl",
          name: "Zupa Miso",
          description: "Tradycyjna japońska zupa z tofu, wodorostami i dymką",
          ingredients: [
            "pasta miso",
            "tofu",
            "wodorosty wakame",
            "szczypiorek",
            "dashi",
          ],
        },
      ],
      carbohydrates: 8,
      fats: 3,
      protein: 6,
      calories: 70,
    },
    {
      price: 1899,
      categoryName: "Rice & Noodles",
      translations: [
        {
          languageCode: "en",
          name: "Pad Thai",
          description:
            "Stir-fried rice noodles with shrimp, tofu, peanuts, and tamarind sauce",
          ingredients: [
            "rice noodles",
            "shrimp",
            "tofu",
            "eggs",
            "peanuts",
            "tamarind",
            "bean sprouts",
          ],
        },
        {
          languageCode: "pl",
          name: "Pad Thai",
          description:
            "Smażony makaron ryżowy z krewetkami, tofu, orzeszkami i sosem tamaryndowym",
          ingredients: [
            "makaron ryżowy",
            "krewetki",
            "tofu",
            "jajka",
            "orzeszki",
            "tamarynd",
            "kiełki",
          ],
        },
      ],
      carbohydrates: 88,
      fats: 28,
      protein: 42,
      calories: 720,
    },
    {
      price: 2099,
      categoryName: "Curries",
      translations: [
        {
          languageCode: "en",
          name: "Green Curry",
          description:
            "Thai green curry with coconut milk, bamboo shoots, and Thai basil",
          ingredients: [
            "coconut milk",
            "green curry paste",
            "bamboo shoots",
            "Thai basil",
            "chicken",
          ],
        },
        {
          languageCode: "pl",
          name: "Zielone Curry",
          description:
            "Tajskie zielone curry z mlekiem kokosowym, pędami bambusa i bazylią tajską",
          ingredients: [
            "mleko kokosowe",
            "pasta curry",
            "pędy bambusa",
            "bazylia tajska",
            "kurczak",
          ],
        },
      ],
      carbohydrates: 28,
      fats: 48,
      protein: 45,
      calories: 680,
    },
    {
      price: 2499,
      categoryName: "Chef's Specials",
      translations: [
        {
          languageCode: "en",
          name: "Peking Duck",
          description:
            "Crispy roasted duck served with pancakes, cucumber, and hoisin sauce",
          ingredients: [
            "duck",
            "pancakes",
            "cucumber",
            "hoisin sauce",
            "spring onions",
          ],
        },
        {
          languageCode: "pl",
          name: "Kaczka po Pekinsku",
          description:
            "Chrupiąca pieczona kaczka podawana z naleśnikami, ogórkiem i sosem hoisin",
          ingredients: ["kaczka", "naleśniki", "ogórek", "sos hoisin", "dymka"],
        },
      ],
      carbohydrates: 42,
      fats: 52,
      protein: 68,
      calories: 850,
    },
  ],
  isPublished: true,
};

// Sample Burger Joint
export const burgerRestaurant: RestaurantSeedData = {
  name: "Burger & Co.",
  address: "789 Burger Boulevard",
  city: "Chicago",
  contactPhoneNumber: "+1 (555) 246-8135",
  currencySymbol: "$",
  deliveryPrice: 299,
  businessHours: generateBusinessHours("10:00", "23:00", []),
  supportedLanguages: ["en"],
  defaultLanguage: "en",
  categories: [
    {
      translations: [{ languageCode: "en", name: "Classic Burgers" }],
    },
    {
      translations: [{ languageCode: "en", name: "Gourmet Burgers" }],
    },
    {
      translations: [{ languageCode: "en", name: "Sides" }],
    },
    {
      translations: [{ languageCode: "en", name: "Shakes" }],
    },
  ],
  dishes: [
    {
      price: 1299,
      categoryName: "Classic Burgers",
      translations: [
        {
          languageCode: "en",
          name: "Classic Cheeseburger",
          description:
            "Beef patty with cheddar cheese, lettuce, tomato, onion, and pickles",
          ingredients: [
            "beef patty",
            "cheddar cheese",
            "lettuce",
            "tomato",
            "onion",
            "pickles",
            "brioche bun",
          ],
        },
      ],
      carbohydrates: 48,
      fats: 42,
      protein: 38,
      calories: 650,
    },
    {
      price: 1699,
      categoryName: "Gourmet Burgers",
      translations: [
        {
          languageCode: "en",
          name: "Truffle Mushroom Burger",
          description:
            "Wagyu beef with truffle aioli, sautéed mushrooms, and Swiss cheese",
          ingredients: [
            "wagyu beef",
            "truffle aioli",
            "mushrooms",
            "Swiss cheese",
            "brioche bun",
          ],
        },
      ],
      carbohydrates: 42,
      fats: 58,
      protein: 52,
      calories: 820,
    },
    {
      price: 599,
      categoryName: "Sides",
      translations: [
        {
          languageCode: "en",
          name: "Loaded Fries",
          description:
            "Crispy fries topped with cheese sauce, bacon bits, and green onions",
          ingredients: ["potatoes", "cheese sauce", "bacon", "green onions"],
        },
      ],
      carbohydrates: 85,
      fats: 48,
      protein: 22,
      calories: 780,
    },
    {
      price: 799,
      categoryName: "Shakes",
      translations: [
        {
          languageCode: "en",
          name: "Oreo Milkshake",
          description: "Creamy vanilla milkshake blended with Oreo cookies",
          ingredients: [
            "vanilla ice cream",
            "milk",
            "Oreo cookies",
            "whipped cream",
          ],
        },
      ],
      carbohydrates: 105,
      fats: 38,
      protein: 18,
      calories: 820,
    },
  ],
  isPublished: true,
};

// Export all sample restaurants
export const sampleRestaurants = {
  italian: italianRestaurant,
  asian: asianFusionRestaurant,
  burger: burgerRestaurant,
};
