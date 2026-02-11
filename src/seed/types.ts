/**
 * Type definitions for automated restaurant seeding
 * This file defines all the types needed to create complete restaurants with menus
 */

export interface BusinessHourInput {
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  openTime: string | null; // Format: "HH:mm"
  closeTime: string | null; // Format: "HH:mm"
  isClosed: boolean;
}

export interface IngredientInput {
  name: string;
  languageCode: string; // e.g., "en", "pl", "es"
}

export interface DishTranslationInput {
  languageCode: string; // e.g., "en", "pl", "es"
  name: string;
  description: string;
  ingredients: string[];
}

export interface DishInput {
  id?: string;
  price: number; // in cents/smallest currency unit
  translations: DishTranslationInput[];
  categoryName: string; // Reference to category
  pictureUrl?: string | null;
  carbohydrates?: number | null;
  fats?: number | null;
  protein?: number | null;
  calories?: number | null;
  weight?: number | null;
  isVisible?: boolean;
}

export interface CategoryTranslationInput {
  languageCode: string;
  name: string;
}

export interface CategoryInput {
  id?: string;
  translations: CategoryTranslationInput[];
  isVisible?: boolean;
}

export interface SocialMediaInput {
  facebookUrl?: string | null;
  instagramUrl?: string | null;
  googleReviewUrl?: string | null;
}

export interface RestaurantTranslationInput {
  languageCode: string;
  name: string;
  description?: string;
}

export interface ImageInput {
  type: "logo" | "cover" | "dish";
  source: "url" | "base64" | "file";
  value: string; // URL, base64 string, or file path
  dishName?: string; // Required if type is "dish"
}

export interface RestaurantSeedData {
  // Basic Info
  name: string;
  address: string;
  city: string;
  contactPhoneNumber?: string | null;
  currencySymbol: string;

  // Social Media
  socials?: SocialMediaInput;

  // Delivery
  deliveryPrice?: number | null; // in cents

  // Hours
  businessHours: BusinessHourInput[];

  // Languages
  supportedLanguages: string[]; // ISO codes: ["en", "pl", "es"]
  defaultLanguage: string; // ISO code

  // Images
  logoImage?: ImageInput;
  coverImage?: ImageInput;

  // Menu Structure
  categories: CategoryInput[];
  dishes: DishInput[];

  // Publishing
  isPublished?: boolean;
}

export interface RestaurantCreationResult {
  success: boolean;
  restaurantId?: string;
  slug?: string;
  error?: string;
  createdCategories: number;
  createdDishes: number;
  uploadedImages: number;
}

export interface SeedingOptions {
  userId: string;
  skipImages?: boolean;
  publishImmediately?: boolean;
  onProgress?: (progress: SeedingProgress) => void;
}

export interface SeedingProgress {
  stage:
    | "initializing"
    | "creating_restaurant"
    | "creating_categories"
    | "creating_dishes"
    | "uploading_images"
    | "completed"
    | "error";
  message: string;
  percentComplete: number;
  currentItem?: string;
}

// Language mapping for ISO codes to database language IDs
export interface LanguageMapping {
  [isoCode: string]: string; // ISO code -> Language UUID
}

// Helper type for category mapping during creation
export interface CategoryMapping {
  [categoryName: string]: string; // Category name -> Category UUID
}
