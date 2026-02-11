/**
 * Test Fixtures for E2E Tests
 * Provides test data and configurations
 */

import {
  RestaurantFormData,
  CategoryFormData,
  DishFormData,
  BusinessHoursData,
} from "../utils/ui-helpers";

export interface TestRestaurantConfig {
  restaurant: RestaurantFormData;
  branding?: { logoPath?: string; coverPath?: string };
  languages?: string[];
  businessHours?: BusinessHoursData[];
  additionalInfo?: {
    deliveryPrice?: number;
    facebookUrl?: string;
    instagramUrl?: string;
    googleReviewUrl?: string;
  };
  categories: CategoryFormData[];
  dishes: DishFormData[];
}

/**
 * Test user credentials
 * Default credentials for E2E testing
 * Override with environment variables if needed
 */
export const testUser = {
  email: process.env.TEST_USER_EMAIL || "oussamalm147@gmail.com",
  password: process.env.TEST_USER_PASSWORD || "$O_uss_ama@2002",
};

/**
 * Test restaurant data - Italian Restaurant
 */
export const italianRestaurantFixture: TestRestaurantConfig = {
  restaurant: {
    name: `Test Italian Restaurant ${Date.now()}`,
    city: "New York",
    address: "123 Pasta Street",
    contactPhoneNumber: "+1 (555) 123-4567",
    currencySymbol: "$",
  },
  branding: {
    logoPath: "src/e2e/fixtures/test-logo.svg",
    coverPath: "src/e2e/fixtures/test-cover.svg",
  },
  languages: ["English", "Italian"],
  businessHours: [
    { dayOfWeek: 0, openTime: "11:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 1, isClosed: true }, // Monday closed
    { dayOfWeek: 2, openTime: "11:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 3, openTime: "11:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 4, openTime: "11:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 5, openTime: "11:00", closeTime: "23:00", isClosed: false },
    { dayOfWeek: 6, openTime: "11:00", closeTime: "23:00", isClosed: false },
  ],
  additionalInfo: {
    deliveryPrice: 5.99,
    facebookUrl: "https://facebook.com/testitalian",
    instagramUrl: "https://instagram.com/testitalian",
    googleReviewUrl: "https://g.page/testitalian",
  },
  categories: [
    { name: "Antipasti" },
    { name: "Pizza" },
    { name: "Pasta" },
    { name: "Desserts" },
  ],
  dishes: [
    {
      name: "Bruschetta",
      description: "Grilled bread with fresh tomatoes and basil",
      price: 1299,
      categoryName: "Antipasti",
      ingredients: ["ciabatta", "tomatoes", "basil", "olive oil"],
      calories: 320,
      protein: 8,
      fats: 12,
      carbohydrates: 45,
      imagePath: "src/e2e/fixtures/test-dish.svg",
    },
    {
      name: "Margherita Pizza",
      description: "Classic pizza with tomato sauce and mozzarella",
      price: 1899,
      categoryName: "Pizza",
      ingredients: ["dough", "tomato sauce", "mozzarella", "basil"],
      calories: 650,
      protein: 28,
      fats: 24,
      carbohydrates: 85,
      imagePath: "src/e2e/fixtures/test-dish.svg",
    },
    {
      name: "Spaghetti Carbonara",
      description: "Creamy pasta with eggs and pancetta",
      price: 2199,
      categoryName: "Pasta",
      ingredients: ["spaghetti", "eggs", "pancetta", "parmesan"],
      calories: 780,
      protein: 32,
      fats: 38,
      carbohydrates: 95,
    },
    {
      name: "Tiramisu",
      description: "Classic Italian coffee dessert",
      price: 899,
      categoryName: "Desserts",
      ingredients: ["mascarpone", "coffee", "ladyfingers", "cocoa"],
      calories: 520,
      protein: 12,
      fats: 32,
      carbohydrates: 58,
    },
  ],
};

/**
 * Test restaurant data - Simple Burger Joint
 */
export const burgerRestaurantFixture: TestRestaurantConfig = {
  restaurant: {
    name: `Test Burger Joint ${Date.now()}`,
    city: "Los Angeles",
    address: "456 Burger Blvd",
    contactPhoneNumber: "+1 (555) 987-6543",
    currencySymbol: "$",
  },
  categories: [{ name: "Burgers" }, { name: "Sides" }, { name: "Drinks" }],
  dishes: [
    {
      name: "Classic Cheeseburger",
      description: "Beef patty with cheddar cheese",
      price: 1299,
      categoryName: "Burgers",
      ingredients: ["beef", "cheddar", "lettuce", "tomato", "bun"],
      calories: 650,
      imagePath: "src/e2e/fixtures/test-dish.svg",
    },
    {
      name: "French Fries",
      description: "Crispy golden fries",
      price: 499,
      categoryName: "Sides",
      ingredients: ["potatoes", "salt", "oil"],
      calories: 380,
    },
    {
      name: "Soda",
      description: "Refreshing soft drink",
      price: 299,
      categoryName: "Drinks",
      ingredients: [],
      calories: 150,
    },
  ],
  branding: {
    logoPath: "src/e2e/fixtures/test-logo.svg",
    coverPath: "src/e2e/fixtures/test-cover.svg",
  },
  languages: ["English", "Spanish"],
  businessHours: [
    { dayOfWeek: 0, openTime: "10:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 1, openTime: "10:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 2, openTime: "10:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 3, openTime: "10:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 4, openTime: "10:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 5, openTime: "10:00", closeTime: "23:00", isClosed: false },
    { dayOfWeek: 6, openTime: "10:00", closeTime: "23:00", isClosed: false },
  ],
  additionalInfo: {
    deliveryPrice: 2.99,
    facebookUrl: "https://facebook.com/testburger",
    instagramUrl: "https://instagram.com/testburger",
    googleReviewUrl: "https://g.page/testburger",
  },
};

/**
 * Minimal test restaurant (for quick tests)
 */
export const minimalRestaurantFixture: TestRestaurantConfig = {
  restaurant: {
    name: `Test Restaurant ${Date.now()}`,
    city: "Test City",
    address: "123 Test Street",
    currencySymbol: "$",
  },
  categories: [{ name: "Main Course" }],
  dishes: [
    {
      name: "Test Dish",
      description: "A test dish for automation",
      price: 999,
      categoryName: "Main Course",
      ingredients: ["ingredient1", "ingredient2"],
    },
  ],
};

/**
 * Invalid test data for error testing
 */
export const invalidRestaurantData = {
  // Missing required fields
  missingName: {
    city: "New York",
    address: "123 Street",
  },
  // Too short fields
  shortName: {
    name: "AB",
    city: "N",
    address: "12",
  },
  // Invalid phone
  invalidPhone: {
    name: "Test Restaurant",
    city: "New York",
    address: "123 Street",
    contactPhoneNumber: "not-a-phone",
  },
};

/**
 * Multi-language test data
 */
export const multilingualRestaurantFixture: TestRestaurantConfig = {
  restaurant: {
    name: `Test Multilingual ${Date.now()}`,
    city: "International City",
    address: "789 Global Ave",
    currencySymbol: "€",
  },
  categories: [
    { name: "Appetizers", languageCode: "en" },
    { name: "Przystawki", languageCode: "pl" },
  ],
  dishes: [
    {
      name: "Mixed Salad",
      description: "Fresh vegetables",
      price: 899,
      categoryName: "Appetizers",
      ingredients: ["lettuce", "tomato", "cucumber"],
      languageCode: "en",
    },
    {
      name: "Sałatka Mieszana",
      description: "Świeże warzywa",
      price: 899,
      categoryName: "Przystawki",
      ingredients: ["sałata", "pomidor", "ogórek"],
      languageCode: "pl",
    },
  ],
};

/**
 * Get unique test restaurant name
 */
export function getUniqueRestaurantName(baseName: string): string {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `${baseName} ${timestamp}-${random}`;
}

/**
 * Generate test data with unique names
 */
export function generateTestRestaurantData(
  baseFixture: TestRestaurantConfig,
): TestRestaurantConfig {
  return {
    ...baseFixture,
    restaurant: {
      ...baseFixture.restaurant,
      name: getUniqueRestaurantName(
        baseFixture.restaurant.name.split(" ").slice(0, -1).join(" "),
      ),
    },
  };
}
