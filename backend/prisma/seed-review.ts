import "dotenv/config"; 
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
    customerEmail: "siti.rahma@yahoo.com",
    productName: "Colombia Supremo",
    rating: 4,
    comment: "Body tebal, aftertaste cokelat. Pengiriman cepat.",
    status: "published",
    isReplied: false,
  },
  {
    customerName: "Ahmad Dahlan",
    customerEmail: "ahmad.d@outlook.com",
    productName: "Gayo Honey Process",
    rating: 3,
    comment: "Kurang cocok dengan selera saya, tapi aroma tetap harum.",
    status: "published",
    isReplied: false,
  },
  {
    customerName: "Dewi Lestari",
    customerEmail: "dewi.l@gmail.com",
    productName: "V60 Dripper Ceramic",
    rating: 5,
    comment: "Dripper berkualitas, seduhan konsisten. Recommended!",
    status: "published",
    isReplied: true,
  },
  {
    customerName: "Rizky Pratama",
    customerEmail: "rizky.p@gmail.com",
    productName: "Ethiopia Guji Highland",
    rating: 5,
    comment: "Bergamot dan peach-nya terasa jelas. Worth it!",
    status: "published",
    isReplied: true,
  },
  {
    customerName: "Anisa Putri",
    customerEmail: "anisa.p@gmail.com",
    productName: "Honduras El Puente",
    rating: 4,
    comment: "Karamel dan citrus-nya seimbang. Packaging rapi.",
    status: "hidden",
    isReplied: false,
  },
  {
    customerName: "Fajar Nugroho",
    customerEmail: "fajar.n@gmail.com",
    productName: "Cold Brew Blend",
    rating: 5,
    comment: "Smooth banget, cocok buat cold brew di rumah.",
    status: "published",
    isReplied: false,
  },
  {
    customerName: "Maya Sari",
    customerEmail: "maya.sari@gmail.com",
    productName: "Hair Bender",
    rating: 4,
    comment: "Khas espresso, cocok buat susu. Mantap!",
    status: "published",
    isReplied: true,
  },
];

async function main() {
  console.log("🌱 Mulai seeding ulasan...");

  // Cek apakah sudah ada data
  const existingCount = await prisma.review.count();
  if (existingCount > 0) {
    console.log(`⚠️  Sudah ada ${existingCount} ulasan. Skip seeding.`);
    console.log("   Kalau mau reset + seed ulang, jalankan:");
    console.log("   pnpm prisma migrate reset\n");
    return;
  }

  const result = await prisma.review.createMany({
    data: reviews,
  });

  console.log(`✅ Berhasil menambahkan ${result.count} ulasan!\n`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding gagal:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });