import { getStorageProvider, processImage } from "~/server/storage";

/**
 * Upload a file to cloud storage
 *
 * This function:
 * 1. Converts the image to WebP format (max 1600px, quality 80)
 * 2. Uploads to the configured storage provider (GCS or Supabase)
 * 3. Returns the relative path (NOT full URL)
 *
 * The frontend should use getImageUrl() to build full URLs.
 *
 * @param path - Relative path where file should be stored (e.g., "restaurants/123/logo.webp")
 * @param file - File Blob to upload
 * @returns Object with relative path or error
 */
export const uploadFileToStorage = async (
  path: string,
  file: Blob,
): Promise<{ path?: string; error?: Error }> => {
  try {
    // Convert Blob to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Process image: resize and convert to WebP
    const processedBuffer = await processImage(buffer, {
      maxWidth: 1600,
      quality: 80,
    });

    // Upload to storage provider
    const storage = getStorageProvider();
    const result = await storage.upload(path, processedBuffer, {
      contentType: "image/webp",
      cacheControl: "public, max-age=31536000, immutable",
    });

    return { path: result.path };
  } catch (error) {
    console.error("Error uploading file:", error);
    return { error: error instanceof Error ? error : new Error(String(error)) };
  }
};

/**
 * Delete a file from cloud storage
 *
 * @param path - Relative path of the file to delete
 */
export const deleteFileFromStorage = async (path: string): Promise<void> => {
  const storage = getStorageProvider();
  await storage.delete(path);
};
