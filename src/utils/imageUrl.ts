/**
 * Image URL Utilities
 *
 * Frontend utilities for building image URLs from relative paths.
 * Uses NEXT_PUBLIC_IMAGE_BASE_URL environment variable.
 */

/**
 * Build a full image URL from a relative path stored in the database.
 *
 * @param relativePath - Relative path stored in database (e.g., "restaurants/123/logo.webp")
 * @returns Full CDN URL or null if path is empty
 *
 * @example
 * const url = getImageUrl("restaurants/123/logo.webp");
 * // Returns: "https://cdn.example.com/restaurants/123/logo.webp"
 */
export const getImageUrl = (
  relativePath: string | null | undefined,
): string | null => {
  if (!relativePath) return null;

  const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

  if (!baseUrl) {
    console.warn("NEXT_PUBLIC_IMAGE_BASE_URL is not configured");
    return relativePath;
  }

  // Remove leading slash if present to avoid double slashes
  const cleanPath = relativePath.startsWith("/")
    ? relativePath.slice(1)
    : relativePath;

  return `${baseUrl}/${cleanPath}`;
};

/**
 * React hook alternative (if needed for memoization)
 * Currently just re-exports getImageUrl
 */
export const useImageUrl = getImageUrl;
