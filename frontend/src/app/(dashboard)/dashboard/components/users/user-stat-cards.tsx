"use client";

import { Users, ShieldCheck, Clock, AlertCircle, User } from "lucide-react";
import { UserStatCard } from "./user-stat-card";
import { UserStatCardsProps } from "@/types/user";
import { UserStatCardSkeleton } from "./user-stat-card-skeleton";

export function UserStatCards({
  stats,
  isLoading,
  isError,
  error,
}: UserStatCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <UserStatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

   if (isError) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-rose-900/50 bg-rose-950/20 px-6 text-sm text-rose-400">
        <AlertCircle className="mr-2 size-4" />
        Gagal memuat ringkasan kategori. {error?.message}
      </div>
    );
  }

  if (!stats || stats.totalUsers === 0) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/50 text-sm text-neutral-500">
        Belum ada data pengguna untuk diringkas.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <UserStatCard
        title="Total Pengguna"
        value={stats?.totalUsers.toLocaleString("id-ID") ?? "-"}
        sub="Seluruh akun terdaftar"
        icon={<Users className="size-4" />}
      />
      <UserStatCard
        title="Tim Internal / Staff"
        value={stats?.internalStaff.toLocaleString("id-ID") ?? "-"}
        sub="Admin, Staff, Roaster"
        icon={<ShieldCheck className="size-4" />}
        subColor="text-neutral-500"
      />
      <UserStatCard
        title="Pelanggan Aktif"
        value={stats?.activeUsers.toLocaleString("id-ID") ?? "-"}
        sub="Status akun aktif"
        icon={<Users className="size-4" />}
        subColor="text-emerald-500"
      />
      <UserStatCard
        title="Menunggu Verifikasi"
        value={stats?.pendingVerification.toLocaleString("id-ID") ?? "-"}
        sub="Perlu tinjauan admin"
        icon={<Clock className="size-4" />}
        subColor="text-rose-500"
      />
    </div>
  );
}
