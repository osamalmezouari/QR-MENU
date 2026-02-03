-- CreateEnum
CREATE TYPE "public"."continents" AS ENUM ('Africa', 'Antarctica', 'Asia', 'Europe', 'Oceania', 'North America', 'South America');

-- CreateEnum
CREATE TYPE "public"."tag_type" AS ENUM ('keto', 'vegan', 'vegetarian', 'low_carb', 'sugar_free', 'low_fat', 'high_protein', 'high_fiber', 'organic', 'gluten_free', 'lactose_free');

-- CreateTable
CREATE TABLE "public"."categories" (
    "id" UUID NOT NULL,
    "menu_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "is_visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."categories_translation" (
    "category_id" UUID NOT NULL,
    "language_id" UUID NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "categories_translation_pkey" PRIMARY KEY ("category_id","language_id")
);

-- CreateTable
CREATE TABLE "public"."dishes" (
    "id" UUID NOT NULL,
    "price" INTEGER NOT NULL,
    "picture_url" TEXT,
    "menu_id" UUID NOT NULL,
    "category_id" UUID,
    "carbohydrates" INTEGER,
    "fats" INTEGER,
    "protein" INTEGER,
    "weight" INTEGER,
    "calories" INTEGER,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "is_visible" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "dishes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."dish_ingredients" (
    "ingredient_name" TEXT NOT NULL,
    "dish_id" UUID NOT NULL,

    CONSTRAINT "dish_ingredients_pkey" PRIMARY KEY ("ingredient_name","dish_id")
);

-- CreateTable
CREATE TABLE "public"."dishes_translation" (
    "dish_id" UUID NOT NULL,
    "language_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "dishes_translation_pkey" PRIMARY KEY ("dish_id","language_id")
);

-- CreateTable
CREATE TABLE "public"."languages" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "iso_code" TEXT NOT NULL,
    "flag_url" TEXT NOT NULL DEFAULT '''''',

    CONSTRAINT "languages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."menu_languages" (
    "menu_id" UUID NOT NULL,
    "language_id" UUID NOT NULL,
    "is_default" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "menu_languages_pkey" PRIMARY KEY ("menu_id","language_id")
);

-- CreateTable
CREATE TABLE "public"."menus" (
    "id" UUID NOT NULL,
    "name" VARCHAR NOT NULL,
    "user_id" UUID NOT NULL,
    "slug" VARCHAR NOT NULL,
    "background_image_url" VARCHAR,
    "city" VARCHAR NOT NULL,
    "address" VARCHAR NOT NULL,
    "is_published" BOOLEAN DEFAULT false,
    "contact_number" VARCHAR,
    "currency_symbol" VARCHAR NOT NULL DEFAULT '$',
    "facebook_url" VARCHAR,
    "google_review_url" VARCHAR,
    "instagram_url" VARCHAR,
    "logo_image_url" VARCHAR,
    "delivery_price" INTEGER,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "menus_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."business_hours" (
    "id" UUID NOT NULL,
    "menu_id" UUID NOT NULL,
    "day_of_week" INTEGER NOT NULL,
    "open_time" VARCHAR,
    "close_time" VARCHAR,
    "is_closed" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "business_hours_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."profiles" (
    "id" UUID NOT NULL,
    "email" VARCHAR NOT NULL,
    "username" VARCHAR,
    "full_name" VARCHAR,
    "updated_at" TIMESTAMPTZ(6),
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "profiles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "languages_name_key" ON "public"."languages"("name");

-- CreateIndex
CREATE UNIQUE INDEX "menus_slug_key" ON "public"."menus"("slug");

-- CreateIndex
CREATE INDEX "idx_menus_slug" ON "public"."menus"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "business_hours_menu_id_day_of_week_key" ON "public"."business_hours"("menu_id", "day_of_week");

-- CreateIndex
CREATE UNIQUE INDEX "profiles_email_key" ON "public"."profiles"("email");

-- CreateIndex
CREATE UNIQUE INDEX "profiles_username_key" ON "public"."profiles"("username");

-- AddForeignKey
ALTER TABLE "public"."categories" ADD CONSTRAINT "categories_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "public"."menus"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."categories_translation" ADD CONSTRAINT "categories_translation_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."categories_translation" ADD CONSTRAINT "categories_translation_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "public"."languages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dishes" ADD CONSTRAINT "dishes_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "public"."menus"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dish_ingredients" ADD CONSTRAINT "dish_ingredients_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "public"."dishes"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dishes_translation" ADD CONSTRAINT "dishes_translation_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "public"."dishes"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dishes_translation" ADD CONSTRAINT "dishes_translation_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "public"."languages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."menu_languages" ADD CONSTRAINT "menu_languages_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "public"."languages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."menu_languages" ADD CONSTRAINT "menu_languages_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "public"."menus"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."menus" ADD CONSTRAINT "menus_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "public"."profiles"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."business_hours" ADD CONSTRAINT "business_hours_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "public"."menus"("id") ON DELETE CASCADE ON UPDATE NO ACTION;
