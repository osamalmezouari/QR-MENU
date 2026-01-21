import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  /**
   * Specify your server-side environment variables schema here. This way you can ensure the app
   * isn't built with invalid env vars.
   */
  server: {
    DATABASE_URL: z
      .string()
      .url()
      .refine(
        (str) => !str.includes("YOUR_MYSQL_URL_HERE"),
        "You forgot to change the default URL",
      ),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    SUPABASE_SERVICE_KEY: z.string().min(1),
    DIRECT_URL: z.string().min(1),
    // Paddle Payment
    PADDLE_API_KEY: z.string().min(1),
    PADDLE_WEBHOOK_SECRET: z.string().min(1),
    PADDLE_STARTER_PRICE_ID: z.string().default("pri_01kcpkfg5fptwk99e0ee5svacv"),
    PADDLE_PRO_PRICE_ID: z.string().default("pri_01kcpkh2s2es6p919x8s0fbbbs"),
    PADDLE_STARTER_MONTHLY_PRICE_ID: z.string().optional(),
    PADDLE_PRO_MONTHLY_PRICE_ID: z.string().optional(),
    // Cloud Storage Configuration
    STORAGE_PROVIDER: z.enum(["s3", "gcs", "supabase"]).default("supabase"),
    // AWS S3 Configuration
    AWS_ACCESS_KEY_ID: z.string().optional(),
    AWS_SECRET_ACCESS_KEY: z.string().optional(),
    AWS_BUCKET_NAME: z.string().optional(),
    AWS_REGION: z.string().default("us-east-1"),
    // Google Cloud Storage Configuration (legacy)
    GCS_PROJECT_ID: z.string().optional(),
    GCS_BUCKET_NAME: z.string().optional(),
    GCS_KEY_FILE: z.string().optional(),
  },

  /**
   * Specify your client-side environment variables schema here. This way you can ensure the app
   * isn't built with invalid env vars. To expose them to the client, prefix them with
   * `NEXT_PUBLIC_`.
   */
  client: {
    NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
    NEXT_PUBLIC_UMAMI_WEBSITE_ID: z.string().optional(),
    NEXT_PUBLIC_UMAMI_URL: z.string().optional(),
    // Paddle.js Client-Side
    NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: z.string().min(1),
    NEXT_PUBLIC_PADDLE_ENV: z.enum(["sandbox", "production"]).default("sandbox"),
    NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID: z.string().min(1),
    NEXT_PUBLIC_PADDLE_PRO_PRICE_ID: z.string().min(1),
    NEXT_PUBLIC_PADDLE_STARTER_MONTHLY_PRICE_ID: z.string().optional(),
    NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID: z.string().optional(),
    // Image CDN Base URL
    NEXT_PUBLIC_IMAGE_BASE_URL: z.string().url(),
  },

  /**
   * You can't destruct `process.env` as a regular object in the Next.js edge runtimes (e.g.
   * middlewares) or client-side so we need to destruct manually.
   */
  runtimeEnv: {
    DATABASE_URL: process.env.DATABASE_URL,
    NODE_ENV: process.env.NODE_ENV,
    DIRECT_URL: process.env.DIRECT_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_KEY: process.env.SUPABASE_SERVICE_KEY,
    NEXT_PUBLIC_UMAMI_WEBSITE_ID: process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
    NEXT_PUBLIC_UMAMI_URL: process.env.NEXT_PUBLIC_UMAMI_URL,
    // Paddle Payment (server)
    PADDLE_API_KEY: process.env.PADDLE_API_KEY,
    PADDLE_WEBHOOK_SECRET: process.env.PADDLE_WEBHOOK_SECRET,
    PADDLE_STARTER_PRICE_ID: process.env.PADDLE_STARTER_PRICE_ID,
    PADDLE_PRO_PRICE_ID: process.env.PADDLE_PRO_PRICE_ID,
    PADDLE_STARTER_MONTHLY_PRICE_ID: process.env.PADDLE_STARTER_MONTHLY_PRICE_ID,
    PADDLE_PRO_MONTHLY_PRICE_ID: process.env.PADDLE_PRO_MONTHLY_PRICE_ID,
    // Paddle.js (client)
    NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
    NEXT_PUBLIC_PADDLE_ENV: process.env.NEXT_PUBLIC_PADDLE_ENV,
    NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID: process.env.NEXT_PUBLIC_PADDLE_STARTER_PRICE_ID,
    NEXT_PUBLIC_PADDLE_PRO_PRICE_ID: process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID,
    NEXT_PUBLIC_PADDLE_STARTER_MONTHLY_PRICE_ID: process.env.NEXT_PUBLIC_PADDLE_STARTER_MONTHLY_PRICE_ID,
    NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID: process.env.NEXT_PUBLIC_PADDLE_PRO_MONTHLY_PRICE_ID,
    // Cloud Storage
    STORAGE_PROVIDER: process.env.STORAGE_PROVIDER,
    // AWS S3
    AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY,
    AWS_BUCKET_NAME: process.env.AWS_BUCKET_NAME,
    AWS_REGION: process.env.AWS_REGION,
    // GCS (legacy)
    GCS_PROJECT_ID: process.env.GCS_PROJECT_ID,
    GCS_BUCKET_NAME: process.env.GCS_BUCKET_NAME,
    GCS_KEY_FILE: process.env.GCS_KEY_FILE,
    NEXT_PUBLIC_IMAGE_BASE_URL: process.env.NEXT_PUBLIC_IMAGE_BASE_URL,
  },
  /**
   * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially
   * useful for Docker builds.
   */
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
});
