-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "public"."continents" AS ENUM ('Africa', 'Antarctica', 'Asia', 'Europe', 'Oceania', 'North America', 'South America');

-- CreateEnum
CREATE TYPE "public"."tag_type" AS ENUM ('keto', 'vegan', 'vegetarian', 'low_carb', 'sugar_free', 'low_fat', 'high_protein', 'high_fiber', 'organic', 'gluten_free', 'lactose_free');

-- CreateTable
CREATE TABLE "public"."categories" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "menu_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."categories_translation" (
    "category_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "language_id" UUID NOT NULL,

    CONSTRAINT "categories_translation_pkey" PRIMARY KEY ("category_id","language_id")
);

-- CreateTable
CREATE TABLE "public"."dishes" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "price" INTEGER NOT NULL,
    "picture_url" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "menu_id" UUID NOT NULL,
    "category_id" UUID,
    "carbohydrates" INTEGER,
    "fats" INTEGER,
    "protein" INTEGER,
    "weight" INTEGER,
    "calories" INTEGER,

    CONSTRAINT "dishes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."dishes_tag" (
    "dish_id" UUID,
    "tag_name" "public"."tag_type" NOT NULL,

    CONSTRAINT "dishes_tag_pkey" PRIMARY KEY ("tag_name")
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
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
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
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "name" TEXT NOT NULL,
    "user_id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "background_image_url" TEXT,
    "city" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "is_published" BOOLEAN NOT NULL DEFAULT false,
    "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "contact_number" TEXT,
    "facebook_url" TEXT,
    "google_review_url" TEXT,
    "instagram_url" TEXT,
    "logo_image_url" TEXT,

    CONSTRAINT "menu_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."profiles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "created_at" TIMESTAMPTZ(6),
    "updated_at" TIMESTAMPTZ(6),
    "username" TEXT,
    "full_name" TEXT,
    "email" TEXT NOT NULL,

    CONSTRAINT "profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."subscriptions" (
    "profile_id" UUID NOT NULL,
    "update_payment_url" TEXT NOT NULL,
    "renews_at" TIMESTAMPTZ(6) NOT NULL,
    "ends_at" TIMESTAMPTZ(6),
    "status" TEXT NOT NULL,
    "created_at" TIMESTAMPTZ(6),
    "subscription_id" TEXT NOT NULL,
    "json_data" JSONB NOT NULL,
    "plan_type" TEXT NOT NULL DEFAULT 'starter',
    "paused_at" TIMESTAMPTZ(6),

    CONSTRAINT "subscriptions_pkey" PRIMARY KEY ("profile_id")
);

-- CreateTable
CREATE TABLE "public"."transactions" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "profile_id" UUID NOT NULL,
    "transaction_id" TEXT NOT NULL,
    "plan_type" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "status" TEXT NOT NULL DEFAULT 'success',
    "invoice_url" TEXT,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "billing_period_start" TIMESTAMPTZ(6),
    "billing_period_end" TIMESTAMPTZ(6),

    CONSTRAINT "transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."dish_variants" (
    "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
    "price" INTEGER,
    "dish_id" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "dish_variants_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."variant_translations" (
    "language_id" UUID NOT NULL,
    "dish_variant_id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "variant_translations_pkey" PRIMARY KEY ("language_id","dish_variant_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "languages_name_key" ON "public"."languages"("name");

-- CreateIndex
CREATE UNIQUE INDEX "menu_slug_key" ON "public"."menus"("slug");

-- CreateIndex
CREATE INDEX "idx_menus_slug" ON "public"."menus"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "profiles_username_key" ON "public"."profiles"("username");

-- CreateIndex
CREATE UNIQUE INDEX "profiles_email_key" ON "public"."profiles"("email");

-- CreateIndex
CREATE UNIQUE INDEX "transactions_transaction_id_key" ON "public"."transactions"("transaction_id");

-- AddForeignKey
ALTER TABLE "public"."categories" ADD CONSTRAINT "categories_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "public"."menus"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."categories_translation" ADD CONSTRAINT "categories_translation_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."categories_translation" ADD CONSTRAINT "categories_translation_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "public"."languages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dishes" ADD CONSTRAINT "dishes_category_id_fkey" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE SET NULL ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dishes" ADD CONSTRAINT "dishes_menu_id_fkey" FOREIGN KEY ("menu_id") REFERENCES "public"."menus"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dishes_tag" ADD CONSTRAINT "dishes_tag_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "public"."dishes"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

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
ALTER TABLE "public"."subscriptions" ADD CONSTRAINT "subscriptions_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."profiles"("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."transactions" ADD CONSTRAINT "transactions_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "public"."subscriptions"("profile_id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."dish_variants" ADD CONSTRAINT "dish_variants_dish_id_fkey" FOREIGN KEY ("dish_id") REFERENCES "public"."dishes"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."variant_translations" ADD CONSTRAINT "variant_translations_dish_variant_id_fkey" FOREIGN KEY ("dish_variant_id") REFERENCES "public"."dish_variants"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "public"."variant_translations" ADD CONSTRAINT "variant_translations_language_id_fkey" FOREIGN KEY ("language_id") REFERENCES "public"."languages"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

