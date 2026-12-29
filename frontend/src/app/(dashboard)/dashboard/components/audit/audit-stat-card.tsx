import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type AuditStatCardProps = {
  title: string;
  value: string | number;
  sub: string;
  icon: ReactNode;
  subColor?: string;
  badge?: ReactNode;
  isLoading?: boolean;
};

export function AuditStatCard({
  title,
  value,
  sub,
  icon,
  subColor = "text-neutral-500",
  badge,
  isLoading = false,
}: AuditStatCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#0A0A0A] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          {title}
        </span>
        <div className="rounded-full bg-neutral-900 p-2 text-neutral-400">
          {icon}
        </div>
      </div>
      <div className="mt-4">
        {isLoading ? (
          <div className="h-8 w-24 animate-pulse rounded bg-neutral-800" />
        ) : (
          <h3 className="text-2xl font-bold text-white">{value}</h3>
        )}
        <div className="mt-1 flex items-center gap-1.5">
          {badge}
          <p className={cn("text-[11px] font-medium", subColor)}>{sub}</p>
        </div>
      </div>
    </div>
  );
}