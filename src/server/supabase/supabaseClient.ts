import { createClient } from "@supabase/supabase-js";

import { type Database } from "./supabaseTypes";

import { env } from "~/env.mjs";

/**
 * Supabase Client Configuration
 *
 * IMPORTANT: Supabase is used ONLY for Authentication (user sign up, login,
 * password reset, OAuth, etc.). The Supabase PostgreSQL database is NOT used.
 *
 * All application data (menus, dishes, categories, profiles, languages, etc.)
 * is stored in the LOCAL PostgreSQL database (Docker) configured via Prisma.
 *
 * File storage (images) is handled by AWS S3 via S3StorageProvider.
 *
 * Architecture:
 * - Auth: Supabase (cloud)
 * - Database: Local PostgreSQL (Docker)
 * - Storage: AWS S3 (cloud)
 */

export const getServiceSupabase = () =>
  createClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.SUPABASE_SERVICE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );

export const clientSupabase = createClient<Database>(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export const supabase = () =>
  typeof window === "undefined" ? getServiceSupabase() : clientSupabase;

export const getUserAsAdmin = async (token: string) => {
  const { data, error } = await getServiceSupabase().auth.getUser(token);

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
};
