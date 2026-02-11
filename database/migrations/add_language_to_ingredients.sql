-- Migration: Add language_id to dish_ingredients for translated ingredients
-- This migration adds support for per-language ingredient translations

-- Step 1: Add the language_id column as nullable first
ALTER TABLE "dish_ingredients" ADD COLUMN "language_id" UUID;

-- Step 2: Get the English language ID and set it as default for existing ingredients
-- First, let's update existing ingredients to use English as default
UPDATE "dish_ingredients" di
SET "language_id" = (
    SELECT id FROM "languages" WHERE "iso_code" = 'en' LIMIT 1
);

-- If no English language exists, try to use the first available language
UPDATE "dish_ingredients" di
SET "language_id" = (
    SELECT id FROM "languages" LIMIT 1
)
WHERE "language_id" IS NULL;

-- Step 3: Make the column NOT NULL now that all rows have values
ALTER TABLE "dish_ingredients" ALTER COLUMN "language_id" SET NOT NULL;

-- Step 4: Drop the old primary key
ALTER TABLE "dish_ingredients" DROP CONSTRAINT "dish_ingredients_pkey";

-- Step 5: Create the new composite primary key
ALTER TABLE "dish_ingredients" ADD PRIMARY KEY ("dish_id", "language_id", "ingredient_name");

-- Step 6: Add foreign key constraint to languages table
ALTER TABLE "dish_ingredients" 
ADD CONSTRAINT "dish_ingredients_language_id_fkey" 
FOREIGN KEY ("language_id") REFERENCES "languages"("id") ON DELETE CASCADE;

-- Success message
SELECT 'Migration complete! dish_ingredients now has language_id column.' as message;
