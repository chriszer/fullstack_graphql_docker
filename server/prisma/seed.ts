import { specifiedDirectives } from "graphql";
import { prisma } from "../src/prisma";

async function seed() {
  //Clear in Fk-safe order: reviews reference games & authors, so delete reviews first.
  await prisma.review.deleteMany();
  await prisma.game.deleteMany();
  await prisma.author.deleteMany();

  const elden = await prisma.game.create({
    data: { title: "Elden Ring", platform: ["PC", "PS5", "Xbox"] },
  });
  const zelda = await prisma.game.create({
    data: { title: "Zelda: Tears of the Kingdom", platform: ["Switch"] },
  });
  const hollow = await prisma.game.create({
    data: { title: "Hollow Knight", platform: ["PC", "Switch"] },
  });
  const mario = await prisma.author.create({
    data: { name: "mario", verified: true },
  });
  const peach = await prisma.author.create({
    data: { name: "peach", verified: false },
  });

  await prisma.review.createMany({
    data: [
      {
        rating: 9,
        content: "A masterpiece of open-world design.",
        gameId: elden.id,
        authorId: mario.id,
      },
      {
        rating: 8,
        content: "Tough but fair.",
        gameId: elden.id,
        authorId: peach.id,
      },
      {
        rating: 10,
        content: "Pure joy.",
        gameId: zelda.id,
        authorId: mario.id,
      },
      {
        rating: 7,
        content: "Beautiful but brutal.",
        gameId: hollow.id,
        authorId: peach.id,
      },
    ],
  });

  console.log("🌱 Seed complete");
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
