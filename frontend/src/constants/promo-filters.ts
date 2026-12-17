import type { PromoStatus } from "@/schemas/promo.schema";

export const PROMO_STATUS_OPTIONS: { value: PromoStatus | "all"; label: string }[] = [
  { value: "all", label: "Status: Semua Promo" },
  { value: "active", label: "Status: Aktif" },
  { value: "terjadwal", label: "Status: Terjadwal" },
  { value: "berakhir", label: "Status: Berakhir" },
];

export const PROMO_TYPE_OPTIONS = [
  { value: "all", label: "Tipe: Semua Diskon" },
  { value: "PERCENTAGE", label: "Tipe: Persentase" },
  { value: "FIXED", label: "Tipe: Nominal" },
] as const;

export type PromoTypeFilter = (typeof PROMO_TYPE_OPTIONS)[number]["value"];