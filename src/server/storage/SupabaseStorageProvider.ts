import {
  storageBucketsNames,
  supabase,
} from "~/server/supabase/supabaseClient";
import type {
  IStorageProvider,
  StorageUploadOptions,
  StorageUploadResult,
} from "./IStorageProvider";

/**
 * Supabase Storage Provider
 *
 * Development/fallback storage provider using Supabase Storage.
 * Used when STORAGE_PROVIDER is set to 'supabase' or not configured.
 */
export class SupabaseStorageProvider implements IStorageProvider {
  private bucketName: string;

  constructor(bucketName: string = storageBucketsNames.menus) {
    this.bucketName = bucketName;
  }

  async upload(
    path: string,
    file: Buffer,
    options?: StorageUploadOptions,
  ): Promise<StorageUploadResult> {
    const { error, data } = await supabase()
      .storage.from(this.bucketName)
      .upload(path, file, {
        upsert: true,
        contentType: options?.contentType ?? "image/webp",
        cacheControl:
          options?.cacheControl ?? "public, max-age=31536000, immutable",
      });

    if (error) {
      throw error;
    }

    return { path: data.path };
  }

  async delete(path: string): Promise<void> {
    const { error } = await supabase()
      .storage.from(this.bucketName)
      .remove([path]);

    // Ignore errors for non-existent files
    if (error && !error.message.includes("not found")) {
      throw error;
    }
  }

  async deleteMany(paths: string[]): Promise<void> {
    if (paths.length === 0) return;

    const { error } = await supabase()
      .storage.from(this.bucketName)
      .remove(paths);

    if (error && !error.message.includes("not found")) {
      throw error;
    }
  }
}
