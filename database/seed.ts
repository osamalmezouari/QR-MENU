import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const languages = [
  {
    name: "English",
    isoCode: "en",
    flagUrl: "https://flagsapi.com/GB/flat/64.png",
  },
  {
    name: "Spanish",
    isoCode: "es",
    flagUrl: "https://flagsapi.com/ES/flat/64.png",
  },
  {
    name: "Arabic",
    isoCode: "ar",
    flagUrl: "https://flagsapi.com/SA/flat/64.png",
  },
  {
    name: "Portuguese",
    isoCode: "pt",
    flagUrl: "https://flagsapi.com/BR/flat/64.png",
  },
  {
    name: "French",
    isoCode: "fr",
    flagUrl: "https://flagsapi.com/FR/flat/64.png",
  },
  {
    name: "German",
    isoCode: "de",
    flagUrl: "https://flagsapi.com/DE/flat/64.png",
  },
  {
    name: "Italian",
    isoCode: "it",
    flagUrl: "https://flagsapi.com/IT/flat/64.png",
  },
  {
    name: "Polish",
    isoCode: "pl",
    flagUrl: "https://flagsapi.com/PL/flat/64.png",
  },
  {
    name: "Dutch",
    isoCode: "nl",
    flagUrl: "https://flagsapi.com/NL/flat/64.png",
  },
  {
    name: "Greek",
    isoCode: "el",
    flagUrl: "https://flagsapi.com/GR/flat/64.png",
  },
];

async function main() {
  console.log("Seeding languages...");

  for (const language of languages) {
    await prisma.languages.upsert({
      where: { name: language.name },
      update: {
        isoCode: language.isoCode,
        flagUrl: language.flagUrl,
      },
      create: {
        name: language.name,
        isoCode: language.isoCode,
        flagUrl: language.flagUrl,
      },
    });
    console.log(`  ✓ ${language.name} (${language.isoCode})`);
  }

  console.log("\n✅ Seed complete! 10 languages seeded.");
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
