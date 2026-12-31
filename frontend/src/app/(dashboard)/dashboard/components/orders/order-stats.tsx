"use client";

import { Wallet, Truck, Package, AlertCircle } from "lucide-react";
import { OrderStatCard } from "./order-stat-card";
import { OrderStatCardSkeleton } from "./order-stat-card-skeleton";
import { formatRupiah } from "@/lib/order-meta";
import type { OrderStatCardsProps } from "@/types/order";

export function OrderStats({
  stats,
  isLoading,
  isError,
  error,
}: OrderStatCardsProps = {}) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <OrderStatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-rose-900/50 bg-rose-950/20 px-6 text-sm text-rose-400">
        <AlertCircle className="mr-2 size-4" />
        Gagal memuat ringkasan pesanan. {error?.message}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/50 text-sm text-neutral-500">
        Belum ada data pesanan untuk diringkas.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <OrderStatCard
        title="Total Nilai Pesanan Hari Ini"
        value={formatRupiah(stats.todayRevenue ?? 0)}
        sub={`${stats.todayOrders ?? 0} pesanan terverifikasi`}
        icon={<Wallet className="size-4" />}
        subColor="text-emerald-500"
      />
      <OrderStatCard
        title="Perlu Disangrai & Dikepak"
        value={`${stats.pendingOrders ?? 0} Paket`}
        sub="Target 22 paket"
        icon={<Package className="size-4" />}
        subColor="text-amber-500"
      />
      <OrderStatCard
        title="Dalam Pengiriman"
        value={`${stats.shippingBatches ?? 0} Batch`}
        sub="Kurir & Roastery"
        icon={<Truck className="size-4" />}
        subColor="text-neutral-500"
      />
    </div>
  );
}