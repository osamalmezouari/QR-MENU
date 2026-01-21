import sharp from "sharp";

export interface ImageProcessingOptions {
  /** Maximum width in pixels (default: 1600) */
  maxWidth?: number;
  /** WebP quality 1-100 (default: 80) */
  quality?: number;
}

/**
 * Process and optimize an image for storage
 *
 * - Resizes to max width (preserving aspect ratio)
 * - Converts to WebP format
 * - Applies quality compression
 *
 * @param file - Input image buffer
 * @param options - Processing options
 * @returns Optimized WebP image buffer
 */
export const processImage = async (
  file: Buffer,
  options: ImageProcessingOptions = {},
): Promise<Buffer> => {
  const { maxWidth = 1600, quality = 80 } = options;

  return sharp(file)
    .resize(maxWidth, null, {
      withoutEnlargement: true, // Don't upscale small images
      fit: "inside",
    })
    .webp({ quality })
    .toBuffer();
};

/**
 * Get image metadata (dimensions, format, etc.)
 */
export const getImageMetadata = async (file: Buffer) => {
  return sharp(file).metadata();
};
