-- Seed the languages table with the 10 languages available in the application
-- These match the languages available in the navbar/website

INSERT INTO "public"."languages" ("id", "name", "iso_code", "flag_url") VALUES
	('a1b2c3d4-e5f6-4a5b-8c9d-0e1f2a3b4c5d', 'English', 'en', 'https://flagsapi.com/GB/flat/64.png'),
	('b2c3d4e5-f6a7-5b6c-9d0e-1f2a3b4c5d6e', 'Spanish', 'es', 'https://flagsapi.com/ES/flat/64.png'),
	('70ea2f77-b6f7-49a7-9ad0-02a1a7913d8a', 'Arabic', 'ar', 'https://flagsapi.com/SA/flat/64.png'),
	('c3d4e5f6-a7b8-6c7d-0e1f-2a3b4c5d6e7f', 'Portuguese', 'pt', 'https://flagsapi.com/BR/flat/64.png'),
	('d4e5f6a7-b8c9-7d8e-1f2a-3b4c5d6e7f8a', 'French', 'fr', 'https://flagsapi.com/FR/flat/64.png'),
	('868e5bfd-cde2-4ba8-b79d-0c2773bc410b', 'German', 'de', 'https://flagsapi.com/DE/flat/64.png'),
	('e5f6a7b8-c9d0-8e9f-2a3b-4c5d6e7f8a9b', 'Italian', 'it', 'https://flagsapi.com/IT/flat/64.png'),
	('f6a7b8c9-d0e1-9f0a-3b4c-5d6e7f8a9b0c', 'Polish', 'pl', 'https://flagsapi.com/PL/flat/64.png'),
	('a7b8c9d0-e1f2-0a1b-4c5d-6e7f8a9b0c1d', 'Dutch', 'nl', 'https://flagsapi.com/NL/flat/64.png'),
	('b8c9d0e1-f2a3-1b2c-5d6e-7f8a9b0c1d2e', 'Greek', 'el', 'https://flagsapi.com/GR/flat/64.png')
ON CONFLICT (name) DO NOTHING;


-- Success message
SELECT 'Seed data loaded successfully! 10 languages seeded.' as message;
