

-- Add all the other languages from seed.sql (skipping English and Polish which already exist)
INSERT INTO "public"."languages" ("id", "name", "iso_code", "flag_url") VALUES
	('1fc3ba53-8dcb-4f1e-807b-f8655384f944', 'Afar', 'DJ', 'https://flagsapi.com/DJ/flat/64.png'),
	('0754133c-0c7d-4c66-a26e-5c07922d12ad', 'Abkhazian', 'GE', 'https://flagsapi.com/GE/flat/64.png'),
	('6a373f45-a818-402b-b990-958fa74d666c', 'Afrikaans', 'ZA', 'https://flagsapi.com/ZA/flat/64.png'),
	('b5e11ba1-c2f9-4275-8353-27b32a0efc50', 'Amharic', 'ET', 'https://flagsapi.com/ET/flat/64.png'),
	('70ea2f77-b6f7-49a7-9ad0-02a1a7913d8a', 'Arabic', 'ar', 'https://flagsapi.com/SA/flat/64.png'),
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


-- Success message
SELECT 'Seed data loaded successfully!' as message;
