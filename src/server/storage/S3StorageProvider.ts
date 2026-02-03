import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
  DeleteObjectsCommand,
} from "@aws-sdk/client-s3";
import {
  CloudFrontClient,
  CreateInvalidationCommand,
} from "@aws-sdk/client-cloudfront";
import {
  type IStorageProvider,
  type StorageUploadOptions,
  type StorageUploadResult,
} from "./IStorageProvider";
import { env } from "~/env.mjs";

/**
 * AWS S3 Storage Provider
 * Implements IStorageProvider for AWS S3 with CloudFront CDN delivery
 */
export class S3StorageProvider implements IStorageProvider {
  private s3Client: S3Client;
  private cloudFrontClient: CloudFrontClient | null = null;
  private bucketName: string;
  private distributionId: string | null;

  constructor() {
    if (
      !env.AWS_ACCESS_KEY_ID ||
      !env.AWS_SECRET_ACCESS_KEY ||
      !env.AWS_BUCKET_NAME
    ) {
      throw new Error(
        "AWS credentials not configured. Set AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, and AWS_BUCKET_NAME.",
      );
    }

    this.bucketName = env.AWS_BUCKET_NAME;
    this.distributionId = env.AWS_CLOUDFRONT_DISTRIBUTION_ID ?? null;

    const credentials = {
      accessKeyId: env.AWS_ACCESS_KEY_ID,
      secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
    };

    this.s3Client = new S3Client({
      region: env.AWS_REGION ?? "us-east-1",
      credentials,
    });

    // Only initialize CloudFront client if distribution ID is configured
    if (this.distributionId) {
      this.cloudFrontClient = new CloudFrontClient({
        region: env.AWS_REGION ?? "us-east-1",
        credentials,
      });
    }
  }

  /**
   * Upload a file to S3 with optimized cache headers for CloudFront
   * Automatically invalidates CloudFront cache if distribution is configured
   */
  async upload(
    path: string,
    file: Buffer,
    options?: StorageUploadOptions,
  ): Promise<StorageUploadResult> {
    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: path,
      Body: file,
      ContentType: options?.contentType ?? "image/webp",
      CacheControl:
        options?.cacheControl ?? "public, max-age=31536000, immutable",
      Metadata: options?.metadata,
    });

    await this.s3Client.send(command);

    // Invalidate CloudFront cache for this path (if configured)
    await this.invalidateCache([path]);

    // Return only the relative path - frontend will prepend NEXT_PUBLIC_IMAGE_BASE_URL
    return { path };
  }

  /**
   * Delete a single file from S3
   */
  async delete(path: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: path,
    });

    await this.s3Client.send(command);

    // Also invalidate cache for deleted file
    await this.invalidateCache([path]);
  }

  /**
   * Delete multiple files from S3 in a single request (batch delete)
   * More efficient than multiple single deletes
   */
  async deleteMany(paths: string[]): Promise<void> {
    if (paths.length === 0) return;

    // S3 batch delete supports up to 1000 objects per request
    const batches = this.chunkArray(paths, 1000);

    for (const batch of batches) {
      const command = new DeleteObjectsCommand({
        Bucket: this.bucketName,
        Delete: {
          Objects: batch.map((key) => ({ Key: key })),
          Quiet: true, // Don't return deleted object details
        },
      });

      await this.s3Client.send(command);
    }

    // Invalidate cache for all deleted paths
    await this.invalidateCache(paths);
  }

  /**
   * Invalidate CloudFront cache for given paths
   * CloudFront paths must start with /
   */
  async invalidateCache(paths: string[]): Promise<void> {
    if (!this.cloudFrontClient || !this.distributionId || paths.length === 0) {
      return;
    }

    try {
      // CloudFront paths must start with /
      const invalidationPaths = paths.map((p) =>
        p.startsWith("/") ? p : `/${p}`,
      );

      const command = new CreateInvalidationCommand({
        DistributionId: this.distributionId,
        InvalidationBatch: {
          CallerReference: `invalidation-${Date.now()}`,
          Paths: {
            Quantity: invalidationPaths.length,
            Items: invalidationPaths,
          },
        },
      });

      await this.cloudFrontClient.send(command);
      console.log(
        `[CloudFront] Invalidated ${paths.length} path(s):`,
        invalidationPaths,
      );
    } catch (error) {
      // Log but don't fail the upload if invalidation fails
      console.error("[CloudFront] Cache invalidation failed:", error);
    }
  }

  /**
   * Helper to chunk array for batch operations
   */
  private chunkArray<T>(array: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  }
}
