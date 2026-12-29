"use client";

import {
  Activity,
  FileEdit,
  ShieldAlert,
  Users,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import type { AuditStatCardsProps } from "@/types/audit";
import { AuditStatCard } from "./audit-stat-card";
import { AuditStatCardSkeleton } from "./audit-stat-card-skeleton";

export function AuditStatCards({
  stats,
  isLoading,
  isError,
  error,
}: AuditStatCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <AuditStatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-rose-900/50 bg-rose-950/20 px-6 text-sm text-rose-400">
        <AlertCircle className="mr-2 size-4" />
        Gagal memuat ringkasan audit. {error?.message}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/50 text-sm text-neutral-500">
        Belum ada data aktivitas untuk diringkas.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <AuditStatCard
        title="Total Aktivitas (Hari Ini)"
        value={stats.totalToday?.toLocaleString("id-ID") ?? "-"}
        sub="dari kemarin"
        icon={<Activity className="size-4" />}
        subColor="text-emerald-500"
        badge={
          <span className="inline-flex items-center rounded bg-emerald-950 px-1.5 py-0.5 text-[10px] text-emerald-400">
            <TrendingUp className="mr-0.5 size-3" />
            14%
          </span>
        }
      />
      <AuditStatCard
        title="Perubahan Data"
        value={stats.dataChanges?.toLocaleString("id-ID") ?? "-"}
        sub="Create, Update & Delete"
        icon={<FileEdit className="size-4" />}
        subColor="text-neutral-500"
      />
      <AuditStatCard
        title="Peringatan Keamanan"
        value={stats.securityAlerts?.toLocaleString("id-ID") ?? "-"}
        sub="Perlu tinjauan admin"
        icon={<ShieldAlert className="size-4" />}
        subColor="text-amber-500"
      />
      <AuditStatCard
        title="Sesi Aktif"
        value={stats.activeSessions?.toLocaleString("id-ID") ?? "-"}
        sub="Roaster, Barista & Admin"
        icon={<Users className="size-4" />}
        subColor="text-neutral-500"
      />
    </div>
  );
}