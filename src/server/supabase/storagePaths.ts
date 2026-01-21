/**
 * Storage Path Conventions
 *
 * All paths follow the pattern: restaurants/{restaurantId}/{type}.webp
 * Paths are relative and should be combined with IMAGE_BASE_URL on frontend.
 */

/**
 * Generate path for dish images
 * Path: restaurants/{restaurantId}/menu/{dishId}.webp
 */
export const generateDishImagePath = ({
  restaurantId,
  dishId,
}: {
  restaurantId: string;
  dishId: string;
}) => `restaurants/${restaurantId}/menu/${dishId}.webp`;

/**
 * Generate path for restaurant logo
 * Path: restaurants/{restaurantId}/logo.webp
 */
export const generateLogoImagePath = ({
  restaurantId,
}: {
  restaurantId: string;
}) => `restaurants/${restaurantId}/logo.webp`;

/**
 * Generate path for restaurant cover/background image
 * Path: restaurants/{restaurantId}/cover.webp
 */
export const generateCoverImagePath = ({
  restaurantId,
}: {
  restaurantId: string;
}) => `restaurants/${restaurantId}/cover.webp`;

// Legacy aliases for backward compatibility during migration
export const generateMenuImagePath = generateLogoImagePath;
export const generateBackgroundImagePath = generateCoverImagePath;
