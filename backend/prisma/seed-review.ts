import "dotenv/config"; // ✅ WAJIB di baris pertama
import { prisma } from "../src/lib/prisma.js";

const reviews = [
  {
    customerName: "Aditya Pratama",
    customerEmail: "aditya.p@gmail.com",
    customerLocation: "Jakarta Selatan",
    productName: "Ethiopia Guji Highland",
    productVariant: "Whole Bean",
    productWeight: "250g",
    rating: 5,
    comment: "Aroma bergamot dan jasmine sangat bersih...",
    status: "published",
    isReplied: false,
  },
  {
    customerName: "Nadia Lestari",
    customerEmail: "nadia.l@gmail.com",
    customerLocation: "Bandung",
    productName: "Gayo Anaerobic Wine",
    productVariant: "Medium-Fine",
    productWeight: "250g",
    rating: 4,
    comment: "Fermentasi wine-nya terasa seimbang, tidak...",
    status: "published",
    isReplied: false,
  },

  {
    customerName: "Andi Saputra",
    customerEmail: "andi.s@gmail.com",
    customerLocation: "Yogyakarta",
    productName: "Honduras El Puente",
    productVariant: "Whole Bean",
    productWeight: "250g",
    rating: 2,
    comment: "Kurang cocok dengan selera saya, agak asam berlebihan.",
    status: "published",
    isReplied: false,
  },
  {
    customerName: "Bella Kartika",
    customerEmail: "bella.k@gmail.com",
    customerLocation: "Medan",
    productName: "Cold Brew Blend",
    productVariant: "Medium-Fine",
    productWeight: "500g",
    rating: 1,
    comment: "Pengiriman lama, kemasan penyok, rasa kurang fresh.",
    status: "published",
    isReplied: false,
  },
  {
    customerName: "nisa Kartika",
    customerEmail: "nisa.k@gmail.com",
    customerLocation: "Medan",
    productName: "Cold Brew Blend",
    productVariant: "Medium-Fine",
    productWeight: "500g",
    rating: 1,
    comment: "Pengiriman lama, kemasan penyok, rasa kurang fresh.",
    status: "published",
    isReplied: false,
  },
  {
    customerName: "Rizky Wijaya",
    customerEmail: "rizky.w@gmail.com",
    customerLocation: "Surabaya",
    productName: "Toraja Sapan Peaberry",
    productVariant: "Whole Bean",
    productWeight: "500g",
    rating: 4,
    comment: "Body tebal dengan sentuhan dark...",
    status: "published",
    isReplied: false,
  },
];

async function main() {
  console.log("🌱 Mulai seeding ulasan...\n");

  let added = 0;
  let skipped = 0;

  for (const review of reviews) {
    // Cek apakah data sudah ada (berdasarkan email + produk)
    const exists = await prisma.review.findFirst({
      where: {
        customerEmail: review.customerEmail,
        productName: review.productName,
      },
    });

    if (exists) {
      skipped++;
      continue;
    }

    await prisma.review.create({ data: review });
    added++;
    console.log(`✅ + ${review.customerName} - ${review.productName}`);
  }

  console.log(`\n🎉 Selesai: ${added} ditambahkan, ${skipped} dilewati.`);
}

main()
  .catch((e) => {
    console.error("❌ Seeding gagal:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
