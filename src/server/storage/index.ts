import { env } from "~/env.mjs";
import { GCSStorageProvider } from "./GCSStorageProvider";
import type { IStorageProvider } from "./IStorageProvider";
import { S3StorageProvider } from "./S3StorageProvider";
import { SupabaseStorageProvider } from "./SupabaseStorageProvider";

export type {
  IStorageProvider,
  StorageUploadOptions,
  StorageUploadResult,
} from "./IStorageProvider";
export { processImage, getImageMetadata } from "./imageProcessor";

/**
 * Get the configured storage provider based on environment
 *
 * - STORAGE_PROVIDER=s3 -> AWS S3 (production recommended)
 * - STORAGE_PROVIDER=gcs -> Google Cloud Storage
 * - STORAGE_PROVIDER=supabase -> Supabase Storage (development)
 */
export const getStorageProvider = (): IStorageProvider => {
  switch (env.STORAGE_PROVIDER) {
    case "s3":
      return new S3StorageProvider();
    case "gcs":
      return new GCSStorageProvider();
    default:
      return new SupabaseStorageProvider();
  }
};

/**
 * Build a full image URL from a relative path
 *
 * Uses NEXT_PUBLIC_IMAGE_BASE_URL to construct the CDN URL.
 * Returns null if path is null/undefined.
 *
 * @param relativePath - Relative path stored in database
 * @returns Full CDN URL or null
 */
export const getImageUrl = (
  relativePath: string | null | undefined,
): string | null => {
  if (!relativePath) return null;

  const baseUrl = env.NEXT_PUBLIC_IMAGE_BASE_URL;
  // Remove leading slash if present to avoid double slashes
  const cleanPath = relativePath.startsWith("/")
    ? relativePath.slice(1)
    : relativePath;

  return `${baseUrl}/${cleanPath}`;
};
