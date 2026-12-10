import { Order } from "@/types";

export const ORDER_STATS = [
  {
    title: "TOTAL NILAI PESANAN HARI INI",
    value: "Rp 14.850.000",
    subtitle: "42 Pesanan terverifikasi",
    trend: "+12.5%",
    icon: "Wallet",
  },
  {
    title: "SEDANG & INSTANT SAIP KIRIM",
    value: "18 Paket",
    subtitle: "Progress pengiriman",
    trend: "75%",
    icon: "Package",
  },
  {
    title: "PENDING ROASTING BATCHES",
    value: "3 Batch",
    subtitle: "Batch Khusus Pekanan #823",
    trend: "GREEN XOA ANF",
    icon: "Flame",
  },
];

export const ORDER_TABS = [
  { id: "all", label: "Semua Pesanan", count: 142 },
  { id: "new", label: "Menunggu Pembayaran", count: 18 },
  { id: "roast", label: "Perlu Diroasting & Diasing", count: 24 },
  { id: "pack", label: "Dalam Pengiriman", count: 32 },
  { id: "done", label: "Selesai", count: 205 },
  { id: "cancel", label: "Dibatalkan", count: 6 },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ICFS-8942",
    date: "21 Oct 2024",
    time: "14:32 WIB",
    customer: "Budi Santoso",
    email: "budi.santoso@gmail.com",
    status: "Lunas",
    statusType: "success",
    amount: "Rp 208.000",
    method: "Gosend Samoday",
    location: "Jakarta Selatan",
    items: [
      { name: "2x Ethiopia Guji Highland", notes: "Whole Bean / 250g" },
    ],
  },
  {
    id: "ICFS-8941",
    date: "21 Oct 2024",
    time: "14:18 WIB",
    customer: "Jessica Tan",
    email: "jessica.tan@gmail.com",
    status: "Lunas",
    statusType: "success",
    amount: "Rp 348.000",
    method: "SiCepat Reguler",
    location: "Bandung",
    items: [
      { name: "1x Gayo Wine Process", notes: "Espresso / 250g" },
      { name: "1x Sweet Memory", notes: "Filter / 250g" },
    ],
  },
];