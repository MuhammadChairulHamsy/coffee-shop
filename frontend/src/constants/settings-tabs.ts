import type { SettingsTab } from "@/types/settings";

export const SETTINGS_TABS: { id: SettingsTab; label: string }[] = [
  { id: "umum", label: "Umum & Profil" },
  { id: "pembayaran", label: "Pembayaran" },
  { id: "pengiriman", label: "Pengiriman & Kurir" },
  { id: "notifikasi", label: "Notifikasi" },
  { id: "keamanan", label: "Keamanan" },
];