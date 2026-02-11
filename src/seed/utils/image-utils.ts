/**
 * Image utilities for restaurant seeding
 * Handles image downloading, processing, and uploading during seeding
 */

import { ImageInput } from "../types";

export interface ImageUploadResult {
  success: boolean;
  path?: string;
  error?: string;
}

export interface ProcessedImage {
  buffer: Buffer;
  contentType: string;
  fileName: string;
}

/**
 * Download image from URL
 */
export async function downloadImage(url: string): Promise<Buffer> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to download image: ${response.statusText}`);
    }
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    throw new Error(
      `Failed to download image from ${url}: ${
        error instanceof Error ? error.message : "Unknown error"
      }`,
    );
  }
}

/**
 * Convert base64 string to buffer
 */
export function base64ToBuffer(base64String: string): Buffer {
  // Handle data URL format (data:image/png;base64,xxx) or raw base64
  const base64Content = base64String.includes(",")
    ? base64String.split(",")[1]!
    : base64String;

  return Buffer.from(base64Content, "base64");
}

/**
 * Get content type from base64 data URL or file extension
 */
export function getContentType(source: string, fileName?: string): string {
  // Check if it's a data URL
  if (source.startsWith("data:")) {
    const match = source.match(/data:([^;]+)/);
    return match?.[1] || "image/jpeg";
  }

  // Check file extension
  if (fileName) {
    const ext = fileName.toLowerCase().split(".").pop();
    switch (ext) {
      case "png":
        return "image/png";
      case "gif":
        return "image/gif";
      case "webp":
        return "image/webp";
      case "svg":
        return "image/svg+xml";
      default:
        return "image/jpeg";
    }
  }

  return "image/jpeg";
}

/**
 * Generate a unique filename for seeded images
 */
export function generateImageFileName(
  restaurantId: string,
  type: ImageInput["type"],
  dishName?: string,
): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);

  if (type === "dish" && dishName) {
    const sanitizedDishName = dishName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .substring(0, 30);
    return `restaurants/${restaurantId}/dishes/${sanitizedDishName}-${timestamp}-${random}.webp`;
  }

  return `restaurants/${restaurantId}/${type}-${timestamp}-${random}.webp`;
}

/**
 * Validate image input
 */
export function validateImageInput(image: ImageInput): string | null {
  if (!image.type) {
    return "Image type is required";
  }

  if (!["logo", "cover", "dish"].includes(image.type)) {
    return `Invalid image type: ${image.type}`;
  }

  if (!image.source) {
    return "Image source is required";
  }

  if (!["url", "base64", "file"].includes(image.source)) {
    return `Invalid image source: ${image.source}`;
  }

  if (!image.value) {
    return "Image value is required";
  }

  if (image.type === "dish" && !image.dishName) {
    return "Dish name is required for dish images";
  }

  return null;
}

/**
 * Image processor options
 */
export interface ImageProcessOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  format?: "webp" | "jpeg" | "png";
}

/**
 * Placeholder for image processing
 * In production, you would use sharp or similar library
 * Note: This should be implemented server-side only
 */
export async function processImageBuffer(
  buffer: Buffer,
  options: ImageProcessOptions = {},
): Promise<Buffer> {
  const { maxWidth = 1600, quality = 80, format = "webp" } = options;

  // In a real implementation, you would:
  // 1. Load the image using sharp
  // 2. Resize if needed
  // 3. Convert to desired format
  // 4. Return the processed buffer

  // For now, return the original buffer
  // This is where you'd add sharp processing:
  // return sharp(buffer)
  //   .resize(maxWidth, null, { withoutEnlargement: true })
  //   .webp({ quality })
  //   .toBuffer();

  return buffer;
}

/**
 * Batch process multiple images
 */
export async function processImagesBatch(
  images: ImageInput[],
  restaurantId: string,
  processFn: (image: ImageInput, path: string) => Promise<ImageUploadResult>,
): Promise<ImageUploadResult[]> {
  const results: ImageUploadResult[] = [];

  for (const image of images) {
    const validationError = validateImageInput(image);
    if (validationError) {
      results.push({ success: false, error: validationError });
      continue;
    }

    const fileName = generateImageFileName(
      restaurantId,
      image.type,
      image.dishName,
    );

    try {
      const result = await processFn(image, fileName);
      results.push(result);
    } catch (error) {
      results.push({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  return results;
}

/**
 * Create a placeholder image buffer (useful for testing)
 */
export function createPlaceholderImage(
  width: number = 400,
  height: number = 300,
  color: string = "#cccccc",
): Buffer {
  // Create a simple SVG placeholder
  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${color}"/>
      <text x="50%" y="50%" font-family="Arial" font-size="20" fill="#666" text-anchor="middle" dy=".3em">
        ${width}x${height}
      </text>
    </svg>
  `;

  return Buffer.from(svg);
}

/**
 * Generate image URL from storage path
 */
export function generateImageUrl(
  storagePath: string,
  baseUrl?: string,
): string {
  if (storagePath.startsWith("http")) {
    return storagePath;
  }

  // If you have a CDN base URL configured
  if (baseUrl) {
    return `${baseUrl}/${storagePath}`;
  }

  return storagePath;
}
