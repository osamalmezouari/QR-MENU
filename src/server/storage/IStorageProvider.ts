/**
 * Storage Provider Interface
 *
 * This abstraction layer allows swapping storage providers (GCS, Supabase, S3, etc.)
 * without modifying business logic. The backend only handles upload/delete operations.
 */

export interface StorageUploadOptions {
  /** MIME type of the file (default: 'image/webp') */
  contentType?: string;
  /** Cache-Control header (default: 'public, max-age=31536000, immutable') */
  cacheControl?: string;
  /** Additional metadata */
  metadata?: Record<string, string>;
}

export interface StorageUploadResult {
  /** Relative path where the file was stored */
  path: string;
}

export interface IStorageProvider {
  /**
   * Upload a file to storage
   * @param path - Relative path where file should be stored
   * @param file - File buffer to upload
   * @param options - Upload options
   * @returns Object containing the relative path
   */
  upload(
    path: string,
    file: Buffer,
    options?: StorageUploadOptions,
  ): Promise<StorageUploadResult>;

  /**
   * Delete a single file from storage
   * @param path - Relative path of the file to delete
   */
  delete(path: string): Promise<void>;

  /**
   * Delete multiple files from storage
   * @param paths - Array of relative paths to delete
   */
  deleteMany(paths: string[]): Promise<void>;
}
