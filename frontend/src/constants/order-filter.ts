export const ORDER_STATUS_TABS = [
  { value: "all", label: "Semua Pesanan" },
  { value: "pending", label: "Menunggu Pembayaran" },
  { value: "confirmed", label: "Perlu Disangrai & Dikepak" },
  { value: "roasting", label: "Dalam Penggilingan" },
  { value: "shipping", label: "Dalam Pengiriman" },
  { value: "completed", label: "Selesai" },
  { value: "cancelled", label: "Dibatalkan" },
] as const;

export const ORDER_RANGE_OPTIONS = [
  { value: "all", label: "Semua Waktu" },
  { value: "24h", label: "24 Jam Terakhir" },
  { value: "7d", label: "7 Hari Terakhir" },
  { value: "30d", label: "30 Hari Terakhir" },
] as const;

export const ORDER_COURIER_OPTIONS = [
  { value: "all", label: "Semua Kurir" },
  { value: "gosend", label: "GoSend" },
  { value: "jne", label: "JNE" },
  { value: "roastery", label: "Kurir Roastery" },
] as const;

export type OrderRangeFilter = (typeof ORDER_RANGE_OPTIONS)[number]["value"];
export type OrderCourierFilter =
  (typeof ORDER_COURIER_OPTIONS)[number]["value"];