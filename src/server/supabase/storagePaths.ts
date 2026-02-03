/**
 * Storage Path Conventions
 *
 * All paths follow the pattern: {restaurantId}/{type}/{filename}.webp
 * Paths are relative and should be combined with IMAGE_BASE_URL on frontend.
 * 
 * Timestamps are appended to filenames for cache busting.
 */

/**
 * Generate path for restaurant logo
 * Path: {restaurantId}/branding/{restaurantId}-logo-{timestamp}.webp
 */
export const generateLogoImagePath = ({
  restaurantId,
}: {
  restaurantId: string;
}) => `${restaurantId}/branding/${restaurantId}-logo-${Date.now()}.webp`;

/**
 * Generate path for restaurant cover/background image
 * Path: {restaurantId}/branding/{restaurantId}-cover-{timestamp}.webp
 */
export const generateCoverImagePath = ({
  restaurantId,
}: {
  restaurantId: string;
}) => `${restaurantId}/branding/${restaurantId}-cover-${Date.now()}.webp`;

/**
 * Generate path for dish images
 * Path: {restaurantId}/dishes/{dishId}-{timestamp}.webp
 */
export const generateDishImagePath = ({
  restaurantId,
  dishId,
}: {
  restaurantId: string;
  dishId: string;
}) => `${restaurantId}/dishes/${dishId}-${Date.now()}.webp`;

// Legacy aliases for backward compatibility during migration
export const generateMenuImagePath = generateLogoImagePath;
export const generateBackgroundImagePath = generateCoverImagePath;
