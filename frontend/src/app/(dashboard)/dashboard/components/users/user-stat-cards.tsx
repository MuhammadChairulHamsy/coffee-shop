"use client";

import { Users, ShieldCheck, Clock } from "lucide-react";
import { UserStatCard } from "./user-stat-card";
import { UserStatCardsProps } from "@/types/user";
import { UserStatCardSkeleton } from "./user-stat-card-skeleton";

export function UserStatCards({ stats, isLoading }: UserStatCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <UserStatCardSkeleton key={i} />
        ))}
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