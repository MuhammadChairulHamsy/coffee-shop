"use client";

import { Tag, Ticket, TrendingUp } from "lucide-react";
import { formatIDR } from "@/utils/format";
import { PromoStatCard } from "./promo-stat-card";
import { PromoStatCardsProps } from "@/types/promos";


export function PromoStatCards({
  stats,
  isLoading,
  isError,
  error,
}: PromoStatCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {/* 1. Promo Aktif */}
      <PromoStatCard
        label="PROMO AKTIF SAAT INI"
        icon={<Tag className="h-4 w-4 text-emerald-500" />}
        isLoading={isLoading}
        value={`${stats?.activePromos ?? 0} Kampanye`}
        subtitle="+2 baru bulan ini"
        subtitleColor="text-emerald-500"
      />

      {/* 2. Total Penggunaan */}
      <PromoStatCard
        label="TOTAL PENGGUNAAN KUPON"
        icon={<Ticket className="h-4 w-4 text-orange-400" />}
        isLoading={isLoading}
        value={`${stats?.totalUsage.toLocaleString("id-ID") ?? 0} Kali`}
        subtitle="Tingkat konversi 18.4%"
        subtitleColor="text-neutral-500"
      />

      {/* 3. Pendapatan dari Promo */}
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
