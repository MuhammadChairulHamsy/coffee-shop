import { Badge } from "@/components/ui/badge";

const ACTION_LABEL: Record<string, string> = {
  UPDATE_SETTINGS: "Ubah Pengaturan Toko",
  ENABLE_2FA: "Aktifkan 2FA",
  DISABLE_2FA: "Nonaktifkan 2FA",
  CHANGE_PASSWORD: "Ubah Password",
  REVOKE_SESSION: "Cabut Sesi",
  REVOKE_OTHER_SESSIONS: "Cabut Semua Sesi Lain",
};

const ACTION_VARIANT: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  UPDATE_SETTINGS: "secondary",
  ENABLE_2FA: "default",
  DISABLE_2FA: "destructive",
  CHANGE_PASSWORD: "outline",
  REVOKE_SESSION: "destructive",
  REVOKE_OTHER_SESSIONS: "destructive",
};

export function AuditLogActionBadge({ action }: { action: string }) {
  return (
    <Badge
      variant={ACTION_VARIANT[action] ?? "secondary"}
      className="rounded-full"
    >
      {ACTION_LABEL[action] ?? action}
    </Badge>
  );
}
