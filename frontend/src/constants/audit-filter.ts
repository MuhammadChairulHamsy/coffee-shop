export const AUDIT_MODULE_OPTIONS = [
  { value: "all", label: "Semua Modul" },
  { value: "StoreSettings", label: "Store Settings" },
  { value: "User", label: "User" },
  { value: "TwoFactor", label: "Two Factor" },
  { value: "Session", label: "Session" },
  { value: "Products", label: "Products" },
  { value: "Category", label: "Category" },
  { value: "Order", label: "Order" },
  { value: "Promo", label: "Promo" },
  { value: "Review", label: "Review" },
] as const;

export const AUDIT_ACTION_OPTIONS = [
  { value: "all", label: "Semua Aksi" },
  { value: "UPDATE", label: "Update" },
  { value: "CREATE", label: "Create" },
  { value: "DELETE", label: "Delete" },
  { value: "UPDATE_SETTINGS", label: "Update Settings" },
  { value: "ENABLE_2FA", label: "Aktifkan 2FA" },
  { value: "DISABLE_2FA", label: "Nonaktifkan 2FA" },
  { value: "CHANGE_PASSWORD", label: "Ubah Password" },
  { value: "REVOKE_SESSION", label: "Cabut Sesi" },
  { value: "REVOKE_OTHER_SESSIONS", label: "Cabut Sesi Lain" },
  { value: "LOGIN", label: "Login" },
] as const;

export const AUDIT_RANGE_OPTIONS = [
  { value: "all", label: "Semua Waktu" },
  { value: "24h", label: "24 Jam Terakhir" },
  { value: "7d", label: "7 Hari Terakhir" },
  { value: "30d", label: "30 Hari Terakhir" },
] as const;

export type AuditModuleFilter = (typeof AUDIT_MODULE_OPTIONS)[number]["value"];
export type AuditActionFilter = (typeof AUDIT_ACTION_OPTIONS)[number]["value"];
export type AuditRangeFilter = (typeof AUDIT_RANGE_OPTIONS)[number]["value"];
