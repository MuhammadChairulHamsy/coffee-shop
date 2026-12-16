import { PromoStatus } from "@/schemas/promo.schema";

// frontend/src/constants/promo-filters.ts
export const PROMO_STATUS_OPTIONS: { value: PromoStatus | "all"; label: string }[] = [
  { value: "all", label: "Status: Semua Promo" },
  { value: "active", label: "Status: Aktif" },
  { value: "scheduled", label: "Status: Terjadwal" },
  { value: "end", label: "Status: Berakhir" },
];
export const PROMO_TYPE_OPTIONS = [
  { value: "all", label: "Status: Semua Promo" },
  { value: "PERCENTAGE", label: "Tipe: Persentase" },
  { value: "FIXED", label: "Tipe: Nominal" },
];

export type PromoTypeFilter = (typeof PROMO_TYPE_OPTIONS)[number]["value"];