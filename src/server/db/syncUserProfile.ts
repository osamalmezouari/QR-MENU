import { type PrismaClient } from "@prisma/client";
import { type User } from "@supabase/supabase-js";

/**
 * Syncs user profile from Supabase auth to local PostgreSQL database.
 * This ensures that authenticated users have a corresponding profile in the local database.
 * 
 * The profile is created or updated based on the Supabase user data:
 * - id: matches the Supabase auth user ID
 * - email: user's email from Supabase
 * - fullName: extracted from user metadata
 * - username: extracted from user metadata
 */
export async function syncUserProfile(db: PrismaClient, user: User) {
  if (!user.email) {
    throw new Error("User email is required");
  }

  const profile = await db.profiles.upsert({
    where: { id: user.id },
    create: {
      id: user.id,
      email: user.email,
      fullName: user.user_metadata?.full_name as string | undefined,
      username: user.user_metadata?.username as string | undefined,
      updatedAt: new Date(),
    },
    update: {
      email: user.email,
      fullName: user.user_metadata?.full_name as string | undefined,
      username: user.user_metadata?.username as string | undefined,
      updatedAt: new Date(),
    },
  });

  return profile;
}
