import { Storage, type Bucket } from "@google-cloud/storage";
import { env } from "~/env.mjs";
import type {
  IStorageProvider,
  StorageUploadOptions,
  StorageUploadResult,
} from "./IStorageProvider";

/**
 * Google Cloud Storage Provider
 *
 * Production-ready storage provider for GCS with CDN integration.
 * Requires GCS_PROJECT_ID, GCS_BUCKET_NAME, and GCS_KEY_FILE environment variables.
 */
export class GCSStorageProvider implements IStorageProvider {
  private bucket: Bucket;

  constructor() {
    if (!env.GCS_PROJECT_ID || !env.GCS_BUCKET_NAME) {
      throw new Error(
        "GCS_PROJECT_ID and GCS_BUCKET_NAME are required for GCS storage",
      );
    }

    const storage = new Storage({
      projectId: env.GCS_PROJECT_ID,
      keyFilename: env.GCS_KEY_FILE,
    });

    this.bucket = storage.bucket(env.GCS_BUCKET_NAME);
  }

  async upload(
    path: string,
    file: Buffer,
    options?: StorageUploadOptions,
  ): Promise<StorageUploadResult> {
    const blob = this.bucket.file(path);

    await blob.save(file, {
      metadata: {
        contentType: options?.contentType ?? "image/webp",
        cacheControl:
          options?.cacheControl ?? "public, max-age=31536000, immutable",
        metadata: options?.metadata,
      },
    });

    return { path };
  }

  async delete(path: string): Promise<void> {
    try {
      await this.bucket.file(path).delete();
    } catch (error) {
      // Ignore 404 errors (file doesn't exist)
      if ((error as { code?: number }).code !== 404) {
        throw error;
      }
    }
  }

  async deleteMany(paths: string[]): Promise<void> {
    await Promise.all(paths.map((path) => this.delete(path)));
  }
}
