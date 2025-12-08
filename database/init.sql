-- FeastQR Local PostgreSQL Database Initialization Script
-- This script creates all necessary tables for the public schema
-- Auth tables are NOT included - they remain in Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create public schema (if it doesn't exist)
CREATE SCHEMA IF NOT EXISTS public;

-- Create enum types
CREATE TYPE public.continents AS ENUM (
  'Africa',
  'Antarctica',
  'Asia',
  'Europe',
  'Oceania',
  'North America',
  'South America'
);

CREATE TYPE public.tag_type AS ENUM (
  'keto',
  'vegan',
  'vegetarian',
  'low_carb',
  'sugar_free',
  'low_fat',
  'high_protein',
  'high_fiber',
  'organic',
  'gluten_free',
  'lactose_free'
);

-- Create tables

-- Languages table
CREATE TABLE IF NOT EXISTS public.languages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR UNIQUE NOT NULL,
  iso_code VARCHAR NOT NULL,
  flag_url VARCHAR DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Profiles table (synced from Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR UNIQUE NOT NULL,
  username VARCHAR UNIQUE,
  full_name VARCHAR,
  updated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subscriptions table
CREATE TABLE IF NOT EXISTS public.subscriptions (
  profile_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE NO ACTION,
  update_payment_url VARCHAR NOT NULL,
  renews_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ,
  status VARCHAR NOT NULL,
  lemon_squeezy_id VARCHAR NOT NULL,
  json_data JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Menus table
CREATE TABLE IF NOT EXISTS public.menus (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR NOT NULL,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  slug VARCHAR UNIQUE NOT NULL,
  background_image_url VARCHAR,
  city VARCHAR NOT NULL,
  address VARCHAR NOT NULL,
  is_published BOOLEAN DEFAULT false,
  contact_number VARCHAR,
  facebook_url VARCHAR,
  google_review_url VARCHAR,
  instagram_url VARCHAR,
  logo_image_url VARCHAR,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_menus_slug ON public.menus(slug);

-- Menu Languages junction table
CREATE TABLE IF NOT EXISTS public.menu_languages (
  menu_id UUID REFERENCES public.menus(id) ON DELETE CASCADE,
  language_id UUID REFERENCES public.languages(id) ON DELETE CASCADE,
  is_default BOOLEAN DEFAULT false,
  PRIMARY KEY (menu_id, language_id)
);

-- Categories table
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  menu_id UUID NOT NULL REFERENCES public.menus(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories Translation table
CREATE TABLE IF NOT EXISTS public.categories_translation (
  category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE,
  language_id UUID REFERENCES public.languages(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  PRIMARY KEY (category_id, language_id)
);

-- Dishes table
CREATE TABLE IF NOT EXISTS public.dishes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  price INTEGER NOT NULL,
  picture_url VARCHAR,
  menu_id UUID NOT NULL REFERENCES public.menus(id) ON DELETE CASCADE,
  category_id UUID REFERENCES public.categories(id),
  carbohydrates INTEGER,
  fats INTEGER,
  protein INTEGER,
  weight INTEGER,
  calories INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Dishes Translation table
CREATE TABLE IF NOT EXISTS public.dishes_translation (
  dish_id UUID REFERENCES public.dishes(id) ON DELETE CASCADE,
  language_id UUID REFERENCES public.languages(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  description TEXT,
  PRIMARY KEY (dish_id, language_id)
);

-- Dishes Tag table
CREATE TABLE IF NOT EXISTS public.dishes_tag (
  tag_name public.tag_type PRIMARY KEY,
  dish_id UUID REFERENCES public.dishes(id) ON DELETE CASCADE
);

-- Dish Variants table
CREATE TABLE IF NOT EXISTS public.dish_variants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  price INTEGER,
  dish_id UUID NOT NULL REFERENCES public.dishes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Variant Translations table
CREATE TABLE IF NOT EXISTS public.variant_translations (
  language_id UUID REFERENCES public.languages(id) ON DELETE CASCADE,
  dish_variant_id UUID REFERENCES public.dish_variants(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  description TEXT,
  PRIMARY KEY (language_id, dish_variant_id)
);

-- Insert default languages
INSERT INTO public.languages (name, iso_code, flag_url) VALUES
  ('English', 'en', 'https://flagsapi.com/GB/flat/64.png'),
  ('Polish', 'pl', 'https://flagsapi.com/PL/flat/64.png'),
  ('Arabic', 'ar', 'https://flagsapi.com/SA/flat/64.png'),
  ('French', 'fr', 'https://flagsapi.com/FR/flat/64.png'),
  ('Spanish', 'es', 'https://flagsapi.com/ES/flat/64.png')
ON CONFLICT (name) DO NOTHING;

COMMENT ON SCHEMA public IS 'FeastQR application data schema - all menus, dishes, and related data';
