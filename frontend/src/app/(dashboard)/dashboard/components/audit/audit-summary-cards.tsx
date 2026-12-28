"use client";

import {
  Activity,
  FileEdit,
  ShieldAlert,
  Users,
  TrendingUp,
} from "lucide-react";
import type { AuditStats } from "@/types/audit";

type Props = { stats?: Partial<AuditStats> };

export function AuditSummaryCards({ stats }: Props) {
  const cards = [
    {
      label: "TOTAL AKTIVITAS (HARI INI)",
      value: stats?.totalToday ?? 0,
      icon: Activity,
      hint: "+14% dari kemarin",
      hintClass: "text-emerald-400",
    },
    {
      label: "PERUBAHAN DATA",
      value: stats?.dataChanges ?? 0,
      icon: FileEdit,
      hint: "Create, Update & Delete",
      hintClass: "text-neutral-500",
    },
    {
      label: "PERINGATAN KEAMANAN",
      value: stats?.securityAlerts ?? 0,
      icon: ShieldAlert,
      hint: "Perlu tinjauan admin",
      hintClass: "text-amber-400",
    },
    {
      label: "SESI AKTIF",
      value: stats?.activeSessions ?? 0,
      icon: Users,
      hint: "Roaster, Barista & Admin",
      hintClass: "text-neutral-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="rounded-xl border border-neutral-800 bg-neutral-950 p-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium uppercase tracking-widest text-neutral-500">
                {c.label}
              </span>
              <Icon className="size-4 text-neutral-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-neutral-100">
              {c.value}
            </div>
            <div className={`mt-1 text-xs ${c.hintClass}`}>
              {c.label === "TOTAL AKTIVITAS (HARI INI)" && (
                <span className="mr-1 inline-flex items-center rounded bg-emerald-950 px-1.5 py-0.5 text-[10px] text-emerald-400">
                  <TrendingUp className="mr-0.5 size-3" />
                  14%
                </span>
              )}
              {c.hint}
            </div>
          </div>
        );
      })}
    </div>
  );
}