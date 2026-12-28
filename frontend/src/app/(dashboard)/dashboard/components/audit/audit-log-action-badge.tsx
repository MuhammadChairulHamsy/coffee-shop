import { Badge } from "@/components/ui/badge";
import { getActionLabel, getActionVariant } from "@/lib/audit-meta";

export function AuditLogActionBadge({ action }: { action: string }) {
  const label = getActionLabel(action);
  const variant = getActionVariant(action);
  
  const styleMap: Record<string, string> = {
    Update: "bg-sky-950/80 text-sky-400 border-sky-900",
    CREATE: "bg-emerald-950/80 text-emerald-400 border-emerald-900",
    DELETE: "bg-rose-950/80 text-rose-400 border-rose-900",
    Security: "bg-amber-950/80 text-amber-400 border-amber-900",
    Login: "bg-neutral-800 text-neutral-300 border-neutral-700",
  };

  return (
    <Badge
      variant={variant as any}
      className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${
        styleMap[label] ?? "border-neutral-700 bg-neutral-800 text-neutral-300"
      }`}
    >
      {label}
    </Badge>
  );
}