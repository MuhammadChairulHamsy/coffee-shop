"use client";

import { Wallet, Truck, Package, Clock } from "lucide-react";
import { useOrderStats } from "@/hooks/use-orders";
import { OrderStatCard } from "./order-stat-card";
import { formatRupiah } from "@/lib/order-meta";

export function OrderStats() {
  const { stats, status } = useOrderStats();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <OrderStatCard
        title="Total Nilai Pesanan Hari Ini"
        value={formatRupiah(stats?.todayRevenue ?? 0)}
        sub={`${stats?.todayOrders ?? 0} pesanan terverifikasi`}
        icon={<Wallet className="size-4" />}
        isLoading={status.isLoading}
      />
      <OrderStatCard
        title="Perlu Disangrai & Dikepak"
        value={`${stats?.pendingOrders ?? 0} Paket`}
        sub="Target 22 paket"
        icon={<Package className="size-4" />}
        isLoading={status.isLoading}
      />
      <OrderStatCard
        title="Dalam Pengiriman"
        value={`${stats?.shippingBatches ?? 0} Batch`}
        sub="Kurir & Roastery"
        icon={<Truck className="size-4" />}
        isLoading={status.isLoading}
      />
    </div>
  );
}