import type { AuditAction, AuditLogEntry, AuditModule } from "@/types/audit";

export const ACTION_LABEL: Record<string, string> = {
  UPDATE_SETTINGS: "Update",
  ENABLE_2FA: "Security",
  DISABLE_2FA: "Security",
  CHANGE_PASSWORD: "Security",
  REVOKE_SESSION: "Security",
  REVOKE_OTHER_SESSIONS: "Security",
  UPDATE: "Update",
  CREATE: "Create",
  DELETE: "Delete",
  LOGIN: "Login",
};

export const ACTION_BADGE: Record<
  string,
  "default" | "secondary" | "destructive" | "outline" | "success" | "warning"
> = {
  UPDATE_SETTINGS: "default",
  ENABLE_2FA: "success",
  DISABLE_2FA: "destructive",
  CHANGE_PASSWORD: "warning",
  REVOKE_SESSION: "destructive",
  REVOKE_OTHER_SESSIONS: "destructive",
  UPDATE: "default",
  CREATE: "success",
  DELETE: "destructive",
  LOGIN: "secondary",
};

export const MODULE_LABEL: Record<string, string> = {
  StoreSettings: "Pengaturan Toko",
  User: "Kelola Pengguna",
  TwoFactor: "Autentikasi 2FA",
  Session: "Sesi Aktif",
  Products: "Katalog Produk",
  Category: "Kategori Produk",
  Promo: "Promo & Diskon",
  Review: "Ulasan Pelanggan",
};

export function getInitials(name?: string) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function getModuleLabel(entity: string): string {
  return MODULE_LABEL[entity] ?? entity;
}

export function getActionLabel(action: string): string {
  return ACTION_LABEL[action] ?? action;
}

export function getActionVariant(action: string) {
  return ACTION_BADGE[action] ?? "secondary";
}

function formatVal(val: unknown): string {
  if (val === null || val === undefined) return "-";
  if (typeof val === "boolean") return val ? "Ya" : "Tidak";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

/** Ringkasan detail perubahan: "field: lama → baru" (max 2 baris) */
export function summarizeChanges(entry: AuditLogEntry): string {
  if (entry.meta?.summary) return entry.meta.summary;

  const fields = entry.meta?.changedFields ?? [];
  const before = entry.meta?.before ?? {};
  const after = entry.meta?.after ?? {};

  if (fields.length === 0) {
    return entry.meta?.target ? `${entry.meta.target}` : "-";
  }

  const parts = fields.slice(0, 2).map((f) => {
    const oldVal = formatVal(before[f]);
    const newVal = formatVal(after[f]);
    return `${f}: ${oldVal} → ${newVal}`;
  });

  const rest = fields.length > 2 ? ` (+${fields.length - 2} lainnya)` : "";
  return parts.join(", ") + rest;
}