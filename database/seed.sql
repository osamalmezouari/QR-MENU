-- Modified seed.sql for local PostgreSQL database
-- This version excludes auth schema data and storage schema data
-- First creates the user profile, then seeds all the menu data

-- Create a test user profile (this would normally be synced from Supabase auth)
INSERT INTO "public"."profiles" ("id", "email", "username", "full_name", "updated_at", "created_at") VALUES
	('7042152a-7151-49f1-9bfd-3d8f156e7aef', 'random@gmail.com', 'testuser', 'Test User', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Data for Name: menus; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."menus" ("id", "name", "user_id", "slug", "background_image_url", "city", "address", "is_published", "updated_at", "created_at", "contact_number") VALUES
	('dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', 'Shawerma Klub Haus', '7042152a-7151-49f1-9bfd-3d8f156e7aef', 'shawerma-klub-haus-krak-w-931', NULL, 'Kraków', 'Prusa', false, '2023-10-22 21:37:45.205+00', '2023-10-22 21:37:45.205+00', '123123123')
ON CONFLICT (id) DO NOTHING;

--Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."categories" ("id", "menu_id", "created_at") VALUES
	('8a004237-33ac-45a2-854e-00ee3d0d3b03', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '2023-10-25 10:48:09.381+00'),
	('d4140553-1136-4a0a-bcb7-936843a4b3eb', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '2023-10-25 17:56:02.313+00'),
	('ee14c0d7-e831-4124-9d82-b0b3a843e596', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '2023-10-26 16:44:00.595+00'),
	('4bade4af-2b56-43b4-be54-0fa8eefb3990', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '2023-10-26 17:06:13.724+00'),
	('14a26a98-8e3b-4e17-9c73-ecebad43d2d5', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '2023-10-26 17:07:39.203+00')
ON CONFLICT (id) DO NOTHING;

-- Polish language should exist from init.sql but let's ensure it has the right ID
UPDATE "public"."languages" SET id = 'c513f49c-7153-43dd-b824-d059c858a0e5' WHERE name = 'Polish';

-- Add all the other languages from seed.sql (skipping English and Polish which already exist)
INSERT INTO "public"."languages" ("id", "name", "iso_code", "flag_url") VALUES
	('1fc3ba53-8dcb-4f1e-807b-f8655384f944', 'Afar', 'DJ', 'https://flagsapi.com/DJ/flat/64.png'),
	('0754133c-0c7d-4c66-a26e-5c07922d12ad', 'Abkhazian', 'GE', 'https://flagsapi.com/GE/flat/64.png'),
	('6a373f45-a818-402b-b990-958fa74d666c', 'Afrikaans', 'ZA', 'https://flagsapi.com/ZA/flat/64.png'),
	('b5e11ba1-c2f9-4275-8353-27b32a0efc50', 'Amharic', 'ET', 'https://flagsapi.com/ET/flat/64.png'),
	('70ea2f77-b6f7-49a7-9ad0-02a1a7913d8a', 'Arabic', 'AE', 'https://flagsapi.com/AE/flat/64.png'),
	('f1ab07aa-38c6-47a5-aaed-63ad02e82afd', 'Assamese', 'IN', 'https://flagsapi.com/IN/flat/64.png'),
	('c635e92d-37c1-436b-859c-142302459723', 'Aymara', 'BO', 'https://flagsapi.com/BO/flat/64.png'),
	('14f1ba6a-c319-4144-a262-bf2010e92b61', 'Azerbaijani', 'AZ', 'https://flagsapi.com/AZ/flat/64.png'),
	('674dcc79-109a-442a-a62e-b2dfcf9cd0c4', 'Bashkir', 'RU', 'https://flagsapi.com/RU/flat/64.png'),
	('729f7b4d-c06a-4152-86be-cfd6cba6d282', 'Belarusian', 'BY', 'https://flagsapi.com/BY/flat/64.png'),
 	('7a32c160-37a5-4e8c-90e6-1d734925e8f5', 'Bulgarian', 'BG', 'https://flagsapi.com/BG/flat/64.png'),
	('e381d2ef-ed64-4bc4-aa1d-e64231e49161', 'Bihari', 'IN', 'https://flagsapi.com/IN/flat/64.png'),
	('a5918e08-05b8-4e5f-a0b8-8d70d821aad6', 'Bislama', 'VU', 'https://flagsapi.com/VU/flat/64.png'),
	('d175a717-bb62-4973-ae2b-cf84ba37b2ce', 'Bengali/Bangla', 'BD', 'https://flagsapi.com/BD/flat/64.png'),
	('92a332c6-8b2e-4fa5-ae85-30786e69f616', 'Tibetan', 'CN', 'https://flagsapi.com/CN/flat/64.png'),
	('5f672e94-92bc-406a-b446-effbdcfb40fb', 'Breton', 'FR', 'https://flagsapi.com/FR/flat/64.png'),
	('199cb522-9906-44da-b3b4-9fed783428e7', 'Catalan', 'ES', 'https://flagsapi.com/ES/flat/64.png'),
	('6c6da6ff-b118-4c7b-ac93-4cf092dd1106', 'Corsican', 'FR', 'https://flagsapi.com/FR/flat/64.png'),
	('2bc0154f-4721-4d23-ae85-74a565e77977', 'Czech', 'CZ', 'https://flagsapi.com/CZ/flat/64.png'),
	('6dc59a67-98b1-4f62-a7d0-f8dd7997e02f', 'Welsh', 'GB', 'https://flagsapi.com/GB/flat/64.png'),
	('89cc793f-f048-4992-82dc-ef4347612e7d', 'Danish', 'DK', 'https://flagsapi.com/DK/flat/64.png'),
	('868e5bfd-cde2-4ba8-b79d-0c2773bc410b', 'German', 'DE', 'https://flagsapi.com/DE/flat/64.png'),
	('349e5acc-ff1b-47d3-b048-6714a5dfe6bd', 'Chinese', 'CN', 'https://flagsapi.com/CN/flat/64.png'),
	('4df6db94-a499-4bed-9f99-acdfe2b001f9', 'Zulu', 'ZA', 'https://flagsapi.com/ZA/flat/64.png')
ON CONFLICT (name) DO NOTHING;

-- Data for Name: categories_translation; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."categories_translation" ("category_id", "name", "language_id") VALUES
	('8a004237-33ac-45a2-854e-00ee3d0d3b03', 'Kebab', 'c513f49c-7153-43dd-b824-d059c858a0e5'),
	('d4140553-1136-4a0a-bcb7-936843a4b3eb', 'Napoje', 'c513f49c-7153-43dd-b824-d059c858a0e5'),
	('ee14c0d7-e831-4124-9d82-b0b3a843e596', 'Zestawy', 'c513f49c-7153-43dd-b824-d059c858a0e5'),
	('4bade4af-2b56-43b4-be54-0fa8eefb3990', 'Tradycyjne', 'c513f49c-7153-43dd-b824-d059c858a0e5'),
	('14a26a98-8e3b-4e17-9c73-ecebad43d2d5', 'Burgery', 'c513f49c-7153-43dd-b824-d059c858a0e5')
ON CONFLICT (category_id, language_id) DO NOTHING;

-- Data for Name: dishes; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."dishes" ("id", "price", "picture_url", "created_at", "menu_id", "category_id", "carbohydrates", "fats", "protein", "weight", "calories") VALUES
	('94ac4e49-3750-455a-ac96-526573fd666c', 1200, NULL, '2023-10-22 22:51:18.312+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', NULL, NULL, NULL, NULL, NULL, NULL),
	('201a1d71-c828-4b86-b312-c8b198cb1efd', 3300, NULL, '2023-10-22 22:29:33.087+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '8a004237-33ac-45a2-854e-00ee3d0d3b03', NULL, NULL, NULL, NULL, NULL),
	('cd98ede6-3544-49c2-93c2-54a5e62709bd', 3225, NULL, '2023-10-25 17:52:02.571+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '8a004237-33ac-45a2-854e-00ee3d0d3b03', 34, 55, 24, NULL, 500),
	('5fa64535-6966-48c3-97f1-c7c7060a8269', 1200, NULL, '2023-10-25 17:53:36.826+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', NULL, NULL, NULL, NULL, NULL, NULL),
	('2dd2eb7c-1016-4693-b220-fa2154a5965c', 800, NULL, '2023-10-25 17:56:29.023+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', 'd4140553-1136-4a0a-bcb7-936843a4b3eb', NULL, NULL, NULL, NULL, NULL),
	('86aa5671-89d0-4b0b-941d-b2d128b1d4d5', 800, NULL, '2023-10-25 17:56:37.028+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', 'd4140553-1136-4a0a-bcb7-936843a4b3eb', NULL, NULL, NULL, NULL, NULL),
	('c63b7ea0-acdc-4a13-afdf-46645bc2516b', 800, NULL, '2023-10-25 17:56:42.686+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', 'd4140553-1136-4a0a-bcb7-936843a4b3eb', NULL, NULL, NULL, NULL, NULL),
	('33f893a6-322e-4fd5-915f-6e792cc83eaa', 3550, NULL, '2023-10-25 19:11:20.77+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '8a004237-33ac-45a2-854e-00ee3d0d3b03', NULL, NULL, NULL, NULL, NULL),
	('1c4e69eb-373e-4fe2-91a4-89fd7c015d4a', 3100, NULL, '2023-10-26 16:45:33.556+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', 'ee14c0d7-e831-4124-9d82-b0b3a843e596', NULL, NULL, NULL, NULL, NULL),
	('c2c8e246-e1b7-456a-ad94-6c29e9d3337e', 1500, NULL, '2023-10-26 16:47:13.307+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', NULL, NULL, NULL, NULL, NULL, NULL),
	('cea72e87-492c-437b-9eb1-5a08c0c1381d', 3800, NULL, '2023-10-26 17:07:19.806+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '4bade4af-2b56-43b4-be54-0fa8eefb3990', NULL, NULL, NULL, NULL, NULL),
	('69d2c84f-3056-4e0b-b130-df33a5d6f18f', 4400, NULL, '2023-10-26 17:08:20.508+00', 'dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', '14a26a98-8e3b-4e17-9c73-ecebad43d2d5', NULL, NULL, NULL, NULL, NULL)
ON CONFLICT (id) DO NOTHING;

-- Data for Name: dish_variants; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."dish_variants" ("id", "price", "dish_id", "created_at") VALUES
	('0253a1ac-bc0d-43c1-82d4-179c12f4d127', 3500, '201a1d71-c828-4b86-b312-c8b198cb1efd', '2023-10-22 22:37:40.584+00'),
	('9961c225-6f87-45b9-a04a-89bd046b730d', 1220, 'cd98ede6-3544-49c2-93c2-54a5e62709bd', '2023-10-25 17:52:19.725+00'),
	('d5b8fd89-3020-4657-bf2a-0a51be642069', 3555, 'cd98ede6-3544-49c2-93c2-54a5e62709bd', '2023-10-25 17:52:39.021+00')
ON CONFLICT (id) DO NOTHING;

-- Data for Name: dishes_tag; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."dishes_tag" ("dish_id", "tag_name") VALUES
	('cd98ede6-3544-49c2-93c2-54a5e62709bd', 'high_fiber'),
	('1c4e69eb-373e-4fe2-91a4-89fd7c015d4a', 'vegan'),
	('1c4e69eb-373e-4fe2-91a4-89fd7c015d4a', 'vegetarian')
ON CONFLICT (tag_name) DO NOTHING;

-- Data for Name: dishes_translation; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."dishes_translation" ("dish_id", "language_id", "name", "description") VALUES
	('94ac4e49-3750-455a-ac96-526573fd666c', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Pierogi Ruskie', 'Pierogi Ruskie'),
	('201a1d71-c828-4b86-b312-c8b198cb1efd', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Kapsalon Shawerma', 'Kapsalon, mięso, surówka, warzywa, sos.'),
	('cd98ede6-3544-49c2-93c2-54a5e62709bd', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Kebab Bułka', 'Mieso, bulka, warzywa, sos'),
	('5fa64535-6966-48c3-97f1-c7c7060a8269', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Frytki', 'Frytki'),
	('2dd2eb7c-1016-4693-b220-fa2154a5965c', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Coca cola', NULL),
	('86aa5671-89d0-4b0b-941d-b2d128b1d4d5', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Coca Cola Zero', NULL),
	('c63b7ea0-acdc-4a13-afdf-46645bc2516b', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Fanta', NULL),
	('33f893a6-322e-4fd5-915f-6e792cc83eaa', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Kebab Pita', 'Mieso, pita, warzywa, sos'),
	('1c4e69eb-373e-4fe2-91a4-89fd7c015d4a', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Zestaw Vegan', NULL),
	('c2c8e246-e1b7-456a-ad94-6c29e9d3337e', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Frytki z serem', NULL),
	('cea72e87-492c-437b-9eb1-5a08c0c1381d', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Kabuli', 'Ryż, warzywa, mięso'),
	('69d2c84f-3056-4e0b-b130-df33a5d6f18f', 'c513f49c-7153-43dd-b824-d059c858a0e5', 'Burger z wołowiną 200g', NULL)
ON CONFLICT (dish_id, language_id) DO NOTHING;

-- Data for Name: menu_languages; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."menu_languages" ("menu_id", "language_id", "is_default") VALUES
	('dce57fbd-29dc-47a2-9a45-3a0dcc10c95a', 'c513f49c-7153-43dd-b824-d059c858a0e5', true)
ON CONFLICT (menu_id, language_id) DO NOTHING;

-- Data for Name: variant_translations; Type: TABLE DATA; Schema: public; Owner: postgres
INSERT INTO "public"."variant_translations" ("language_id", "dish_variant_id", "name", "description") VALUES
	('c513f49c-7153-43dd-b824-d059c858a0e5', '0253a1ac-bc0d-43c1-82d4-179c12f4d127', 'Z wolowina', 'Z miesem wolowym'),
	('c513f49c-7153-43dd-b824-d059c858a0e5', '9961c225-6f87-45b9-a04a-89bd046b730d', 'Z wolowina', 'Z miesem wolowym'),
	('c513f49c-7153-43dd-b824-d059c858a0e5', 'd5b8fd89-3020-4657-bf2a-0a51be642069', 'Bez bulki', 'To samo bez bulki')
ON CONFLICT (language_id, dish_variant_id) DO NOTHING;

-- Success message
SELECT 'Seed data loaded successfully!' as message;
