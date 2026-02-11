# Restaurant Seeding Module

This module provides automated restaurant creation functionality for FeastQR. It allows you to create complete restaurants with menus, categories, dishes, translations, business hours, and images programmatically.

## Features

- ✅ **Complete Restaurant Creation** - Creates restaurants with all necessary data
- ✅ **Multi-language Support** - Supports multiple languages for menus, categories, and dishes
- ✅ **Categories & Dishes** - Full menu structure with categories and dishes
- ✅ **Translations** - Automatic creation of translations for all menu items
- ✅ **Business Hours** - Define operating hours for each day of the week
- ✅ **Social Media Links** - Add Facebook, Instagram, and Google Review URLs
- ✅ **Image Support** - Handle logo, cover, and dish images
- ✅ **Progress Tracking** - Real-time progress updates during creation
- ✅ **Batch Processing** - Create multiple restaurants at once
- ✅ **Sample Data** - Pre-built sample restaurants for testing

## Quick Start

### 1. Basic Usage

```typescript
import { RestaurantSeedingService, sampleRestaurants } from "~/seed";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const seedingService = new RestaurantSeedingService(prisma);

// Create a restaurant from sample data
const result = await seedingService.createRestaurant(
  sampleRestaurants.italian,
  {
    userId: "user-uuid-here",
    publishImmediately: true,
  },
);

console.log(`Created restaurant: ${result.slug}`);
```

### 2. With Progress Tracking

```typescript
const result = await seedingService.createRestaurant(
  sampleRestaurants.italian,
  {
    userId: "user-uuid-here",
    onProgress: (progress) => {
      console.log(`${progress.stage}: ${progress.percentComplete}%`);
    },
  },
);
```

### 3. Create Multiple Restaurants

```typescript
const results = await seedingService.createMultipleRestaurants(
  [
    sampleRestaurants.italian,
    sampleRestaurants.asian,
    sampleRestaurants.burger,
  ],
  { userId: "user-uuid-here" },
);
```

## Sample Restaurants

The module includes three pre-built sample restaurants:

### 1. Italian Restaurant (Bella Napoli)

- 6 categories: Antipasti, Pizza, Pasta, Main Courses, Desserts, Beverages
- 16 dishes with full nutritional information
- English & Polish translations

### 2. Asian Fusion (Dragon Garden)

- 5 categories: Appetizers, Soups, Rice & Noodles, Curries, Chef's Specials
- 6 dishes
- English & Polish translations

### 3. Burger Joint (Burger & Co.)

- 4 categories: Classic Burgers, Gourmet Burgers, Sides, Shakes
- 4 dishes
- English only

## Data Structure

### RestaurantSeedData

```typescript
interface RestaurantSeedData {
  // Basic Info
  name: string;
  address: string;
  city: string;
  contactPhoneNumber?: string;
  currencySymbol: string;

  // Social Media
  socials?: {
    facebookUrl?: string;
    instagramUrl?: string;
    googleReviewUrl?: string;
  };

  // Delivery
  deliveryPrice?: number; // in cents

  // Hours (0 = Sunday, 6 = Saturday)
  businessHours: {
    dayOfWeek: number;
    openTime: string | null; // "HH:mm"
    closeTime: string | null;
    isClosed: boolean;
  }[];

  // Languages
  supportedLanguages: string[]; // ISO codes: ["en", "pl"]
  defaultLanguage: string;

  // Images
  logoImage?: ImageInput;
  coverImage?: ImageInput;

  // Menu Structure
  categories: CategoryInput[];
  dishes: DishInput[];

  // Publishing
  isPublished?: boolean;
}
```

### CategoryInput

```typescript
interface CategoryInput {
  translations: {
    languageCode: string;
    name: string;
  }[];
  isVisible?: boolean;
}
```

### DishInput

```typescript
interface DishInput {
  price: number; // in cents
  categoryName: string; // References category
  translations: {
    languageCode: string;
    name: string;
    description: string;
    ingredients: string[];
  }[];
  pictureUrl?: string;
  carbohydrates?: number;
  fats?: number;
  protein?: number;
  calories?: number;
  weight?: number;
  isVisible?: boolean;
}
```

## Custom Restaurant Example

```typescript
const customRestaurant: RestaurantSeedData = {
  name: "My Restaurant",
  address: "123 Main St",
  city: "New York",
  currencySymbol: "$",
  businessHours: [
    { dayOfWeek: 0, openTime: "10:00", closeTime: "22:00", isClosed: false },
    { dayOfWeek: 1, openTime: "10:00", closeTime: "22:00", isClosed: false },
    // ... more days
  ],
  supportedLanguages: ["en"],
  defaultLanguage: "en",
  categories: [
    {
      translations: [{ languageCode: "en", name: "Starters" }],
      isVisible: true,
    },
  ],
  dishes: [
    {
      price: 1299, // $12.99
      categoryName: "Starters",
      translations: [
        {
          languageCode: "en",
          name: "Garlic Bread",
          description: "Fresh bread with garlic butter",
          ingredients: ["bread", "garlic butter", "herbs"],
        },
      ],
      calories: 350,
      isVisible: true,
    },
  ],
  isPublished: true,
};

const result = await seedingService.createRestaurant(customRestaurant, {
  userId: "user-uuid-here",
});
```

## Image Handling

### Image Input Types

```typescript
// From URL
const logoImage = {
  type: "logo" as const,
  source: "url" as const,
  value: "https://example.com/logo.png",
};

// From Base64
const coverImage = {
  type: "cover" as const,
  source: "base64" as const,
  value: "data:image/png;base64,iVBORw0KGgo...",
};

// For dishes
const dishImage = {
  type: "dish" as const,
  source: "url" as const,
  value: "https://example.com/dish.png",
  dishName: "Margherita Pizza",
};
```

### Image Utilities

```typescript
import { downloadImage, base64ToBuffer, generateImageFileName } from "~/seed";

// Download image from URL
const imageBuffer = await downloadImage("https://example.com/image.png");

// Convert base64 to buffer
const buffer = base64ToBuffer("data:image/png;base64,...");

// Generate storage path
const path = generateImageFileName("restaurant-id", "logo");
// Returns: restaurants/restaurant-id/logo-timestamp-random.webp
```

## Error Handling

```typescript
const result = await seedingService.createRestaurant(data, options);

if (!result.success) {
  console.error("Failed:", result.error);
} else {
  console.log("Success!");
  console.log(`Categories: ${result.createdCategories}`);
  console.log(`Dishes: ${result.createdDishes}`);
}
```

## Running the Examples

```bash
# Run the examples file
npx tsx src/seed/examples.ts
```

## API Reference

### RestaurantSeedingService

#### `createRestaurant(data, options)`

Creates a single restaurant with all associated data.

**Parameters:**

- `data: RestaurantSeedData` - The restaurant data
- `options: SeedingOptions` - Creation options
  - `userId: string` - Required. The user ID who owns the restaurant
  - `skipImages?: boolean` - Skip image processing (default: false)
  - `publishImmediately?: boolean` - Publish after creation (default: false)
  - `onProgress?: (progress: SeedingProgress) => void` - Progress callback

**Returns:** `Promise<RestaurantCreationResult>`

#### `createMultipleRestaurants(restaurants, options)`

Creates multiple restaurants in batch.

**Parameters:**

- `restaurants: RestaurantSeedData[]` - Array of restaurant data
- `options: SeedingOptions` - Same as createRestaurant

**Returns:** `Promise<RestaurantCreationResult[]>`

## File Structure

```
src/seed/
├── index.ts                          # Main exports
├── types.ts                          # TypeScript types
├── examples.ts                       # Usage examples
├── data/
│   └── sample-restaurants.ts        # Sample restaurant data
├── services/
│   └── restaurant-seeding.service.ts # Main service
└── utils/
    └── image-utils.ts                # Image utilities
```

## Notes

- All prices should be provided in the smallest currency unit (cents)
- Language codes must match the ISO codes in your database
- Images are stored as URLs/paths - actual upload logic needs to be implemented based on your storage provider
- The service validates all data before creation and provides detailed error messages
