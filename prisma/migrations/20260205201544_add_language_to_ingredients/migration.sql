/*
  Warnings:

  - The primary key for the `dish_ingredients` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `language_id` to the `dish_ingredients` table without a default value. This is not possible if the table is not empty.
  - Made the column `is_published` on table `menus` required. This step will fail if there are existing NULL values in that column.
  - Made the column `created_at` on table `menus` required. This step will fail if there are existing NULL values in that column.
  - Made the column `updated_at` on table `menus` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "business_hours" DROP CONSTRAINT "business_hours_menu_id_fkey";

-- DropForeignKey
ALTER TABLE "categories" DROP CONSTRAINT "categories_menu_id_fkey";

-- DropForeignKey
ALTER TABLE "categories_translation" DROP CONSTRAINT "categories_translation_category_id_fkey";

-- DropForeignKey
ALTER TABLE "categories_translation" DROP CONSTRAINT "categories_translation_language_id_fkey";

-- DropForeignKey
ALTER TABLE "dish_ingredients" DROP CONSTRAINT "dish_ingredients_dish_id_fkey";

-- DropForeignKey
ALTER TABLE "dishes" DROP CONSTRAINT "dishes_menu_id_fkey";

-- DropForeignKey
ALTER TABLE "dishes_translation" DROP CONSTRAINT "dishes_translation_dish_id_fkey";

-- DropForeignKey
ALTER TABLE "dishes_translation" DROP CONSTRAINT "dishes_translation_language_id_fkey";

-- DropForeignKey
ALTER TABLE "menu_languages" DROP CONSTRAINT "menu_languages_language_id_fkey";

-- DropForeignKey
ALTER TABLE "menu_languages" DROP CONSTRAINT "menu_languages_menu_id_fkey";

-- DropForeignKey
ALTER TABLE "menus" DROP CONSTRAINT "menus_user_id_fkey";

-- AlterTable
ALTER TABLE "business_hours" ALTER COLUMN "open_time" SET DATA TYPE TEXT,
ALTER COLUMN "close_time" SET DATA TYPE TEXT;

-- AlterTable
ALTER TABLE "categories" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMP(3);

-- AlterTable (MODIFIED FOR DATA SAFETY)
-- Step 1: Add language_id as NULLABLE first
ALTER TABLE "dish_ingredients" DROP CONSTRAINT "dish_ingredients_pkey";
ALTER TABLE "dish_ingredients" ADD COLUMN "language_id" UUID;

-- Step 2: Set existing ingredients to English (or first available language)
UPDATE "dish_ingredients" 
SET "language_id" = (SELECT id FROM "languages" WHERE "iso_code" = 'en' LIMIT 1);

-- Fallback: if no English, use any language
UPDATE "dish_ingredients" 
SET "language_id" = (SELECT id FROM "languages" LIMIT 1)
WHERE "language_id" IS NULL;

-- Step 3: Now make it NOT NULL
ALTER TABLE "dish_ingredients" ALTER COLUMN "language_id" SET NOT NULL;

-- Step 4: Add new primary key
ALTER TABLE "dish_ingredients" ADD CONSTRAINT "dish_ingredients_pkey" PRIMARY KEY ("dish_id", "language_id", "ingredient_name");

-- AlterTable
ALTER TABLE "dishes" ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMP(3);

-- AlterTable
ALTER TABLE "menus" ALTER COLUMN "name" SET DATA TYPE TEXT,
ALTER COLUMN "slug" SET DATA TYPE TEXT,
ALTER COLUMN "background_image_url" SET DATA TYPE TEXT,
ALTER COLUMN "city" SET DATA TYPE TEXT,
ALTER COLUMN "address" SET DATA TYPE TEXT,
ALTER COLUMN "is_published" SET NOT NULL,
ALTER COLUMN "contact_number" SET DATA TYPE TEXT,
ALTER COLUMN "currency_symbol" SET DATA TYPE TEXT,
ALTER COLUMN "facebook_url" SET DATA TYPE TEXT,
ALTER COLUMN "google_review_url" SET DATA TYPE TEXT,
ALTER COLUMN "instagram_url" SET DATA TYPE TEXT,
ALTER COLUMN "logo_image_url" SET DATA TYPE TEXT,
ALTER COLUMN "created_at" SET NOT NULL,
ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "updated_at" SET NOT NULL,
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMP(3);

-- AlterTable
ALTER TABLE "profiles" ALTER COLUMN "email" SET DATA TYPE TEXT,
ALTER COLUMN "username" SET DATA TYPE TEXT,
ALTER COLUMN "full_name" SET DATA TYPE TEXT,
ALTER COLUMN "updated_at" SET DATA TYPE TIMESTAMP(3),
ALTER COLUMN "created_at" SET DATA TYPE TIMESTAMP(3);

-- AddForeignKey
ALTER TABLE "categories" ADD CONSTRAINT "categories_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "menus"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "categories_translation" ADD CONSTRAINT "categories_translation_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "categories"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "categories_translation" ADD CONSTRAINT "categories_translation_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "languages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dishes" ADD CONSTRAINT "dishes_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "menus"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dish_ingredients" ADD CONSTRAINT "dish_ingredients_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "dishes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dish_ingredients" ADD CONSTRAINT "dish_ingredients_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "languages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dishes_translation" ADD CONSTRAINT "dishes_translation_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "dishes"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dishes_translation" ADD CONSTRAINT "dishes_translation_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "languages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "menu_languages" ADD CONSTRAINT "menu_languages_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "languages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "menu_languages" ADD CONSTRAINT "menu_languages_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "menus"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "menus" ADD CONSTRAINT "menus_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "profiles"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "business_hours" ADD CONSTRAINT "business_hours_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "menus"("id") ON DELETE CASCADE ON UPDATE CASCADE;
