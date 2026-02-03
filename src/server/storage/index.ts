import { env } from "~/env.mjs";
import type { IStorageProvider } from "./IStorageProvider";
import { S3StorageProvider } from "./S3StorageProvider";

export type {
  IStorageProvider,
  StorageUploadOptions,
  StorageUploadResult,
} from "./IStorageProvider";
// NOTE: Do NOT re-export from imageProcessor here - it imports 'sharp' which
// has native dependencies that can't be bundled for client-side code.
// Import directly from './imageProcessor' in server-only code when needed.

/**
 * Get the configured storage provider
 *
 * Uses AWS S3 for all storage operations.
 * CloudFront CDN is used for serving images.
 */
export const getStorageProvider = (): IStorageProvider => {
  return new S3StorageProvider();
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
