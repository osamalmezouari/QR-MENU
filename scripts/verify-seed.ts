import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const count = await prisma.languages.count();
  console.log(`There are ${count} languages in the database.`);
  
  const sample = await prisma.languages.findFirst({
    where: { name: 'Afar' }
  });
  console.log('Sample "Afar" language found:', !!sample);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
