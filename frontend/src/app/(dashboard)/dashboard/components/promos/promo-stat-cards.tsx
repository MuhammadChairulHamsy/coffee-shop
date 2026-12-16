"use client";

import { AlertCircle, Tag, Ticket, TrendingUp } from "lucide-react";
import { formatIDR } from "@/utils/format";
import { PromoStatCard } from "./promo-stat-card";
import { PromoStatCardSkeleton } from "./promo-stat-card-skeleton";
import { PromoStatCardsProps } from "@/types/promos";

export function PromoStatCards({
  stats,
  isLoading,
  isError,
  error,
}: PromoStatCardsProps) {
  // 1. Loading State
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <PromoStatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // 2. Error State
  if (isError) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-rose-900/50 bg-rose-950/20 px-6 text-sm text-rose-400">
        <AlertCircle className="mr-2 size-4" />
        Gagal memuat ringkasan promo. {error?.message}
      </div>
    );
  }

  // 3. Empty State
 if (!stats || (stats.activePromos === 0 && stats.totalUsage === 0)) {
  return (
    <div className="flex h-32 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/50 text-sm text-neutral-500">
      Belum ada data promo untuk diringkas.
    </div>
  );
}

  // 4. Data State
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <PromoStatCard
        label="PROMO AKTIF SAAT INI"
        icon={<Tag className="h-4 w-4 text-emerald-500" />}
        isLoading={isLoading}
        value={`${stats?.activePromos ?? 0} Kampanye`}
        subtitle="+2 baru bulan ini"
        subtitleColor="text-emerald-500"
      />
      <PromoStatCard
        label="TOTAL PENGGUNAAN KUPON"
        icon={<Ticket className="h-4 w-4 text-orange-400" />}
        isLoading={isLoading}
        value={`${stats?.totalUsage.toLocaleString("id-ID") ?? 0} Kali`}
        subtitle="Tingkat konversi 18.4%"
        subtitleColor="text-neutral-500"
      />
      <PromoStatCard
        label="PENDAPATAN DARI PROMO"
        icon={<TrendingUp className="h-4 w-4 text-emerald-500" />}
        isLoading={isLoading}
        value={formatIDR(stats?.totalDiscount ?? 0)}
        subtitle="+14.2% vs bulan lalu"
        subtitleColor="text-emerald-500"
      />
    </div>
  );
}