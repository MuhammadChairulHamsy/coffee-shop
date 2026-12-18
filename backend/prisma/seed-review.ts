import { prisma } from "../src/lib/prisma.js";

const reviews = [
  {
    customerName: "Budi Santoso",
    customerEmail: "budi@gmail.com",
    productName: "Ethiopia Yirgacheffe",
    rating: 5,
    comment: "Rasanya luar biasa! Floral dan fruity, cocok untuk pour-over pagi.",
    status: "published",
    isReplied: true,
  },
  {
    customerName: "Siti Rahma",
    customerEmail: "siti@gmail.com",
    productName: "Colombia Supremo",
    rating: 4,
    comment: "Body tebal, aftertaste cokelat. Pengiriman cepat.",
    status: "published",
    isReplied: false,
  },
];

async function main() {
  for (const r of reviews) {
    await prisma.review.create({ data: r });
  }
  console.log(`Seed ${reviews.length} ulasan selesai!`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());