export const STATUS_LABEL: Record<string, string> = {
  pending: "Menunggu Pembayaran",
  confirmed: "Perlu Disangrai & Dikepak",
  roasting: "Dalam Pengiriman",
  shipping: "Dalam Pengiriman",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

export const STATUS_STYLE: Record<string, string> = {
  pending: "bg-amber-950/60 text-amber-400 border-amber-900",
  confirmed: "bg-orange-950/60 text-orange-400 border-orange-900",
  roasting: "bg-sky-950/60 text-sky-400 border-sky-900",
  shipping: "bg-sky-950/60 text-sky-400 border-sky-900",
  completed: "bg-emerald-950/60 text-emerald-400 border-emerald-900",
  cancelled: "bg-rose-950/60 text-rose-400 border-rose-900",
};

export const CHANNEL_LABEL: Record<string, string> = {
  web: "Web Direct",
  whatsapp: "WhatsApp",
  b2b: "B2B Partner",
  marketplace: "Marketplace",
};

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}