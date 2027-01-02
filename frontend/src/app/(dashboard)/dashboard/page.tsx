"use client";

import * as React from "react";
import { useDashboardOverview } from "@/hooks/use-dashboard";
import type { DashboardRange } from "@/schemas/dashboard.schema";
import { formatDate } from "@/utils/format";
import { SectionCards } from "@/components/section-cards";
import { ChartSalesArea } from "@/components/chart-sales-area";
import { RecentOrdersTable } from "@/components/recent-orders-table";
import { LatestOrdersCard } from "./components/latest-order-card";

export default function DashboardPage() {
  const [range, setRange] = React.useState<DashboardRange>("7d");
  const { overview, status, refetch } = useDashboardOverview(range);

  const [formattedDate, setFormattedDate] = React.useState("");
  React.useEffect(() => {
    setFormattedDate(new Date().toISOString());
  }, []);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h1 className="font-playfair text-sidebar-foreground text-3xl font-bold tracking-wider">
            Dashboard
          </h1>
          <p className="text-sm text-sidebar-foreground">
            Ringkasan operasional roasting, penjualan kopi, dan alur order
            langsung Coffesy Hub.
          </p>
        </div>
        <div className="w-fit rounded-full border bg-muted/40 px-4 py-1.5 text-xs font-medium text-sidebar-foreground shadow-2xs">
          {formattedDate ? formatDate(formattedDate) : "Memuat tanggal..."}
        </div>
      </div>

      <div className="@container/main flex flex-1 flex-col gap-6">
        <SectionCards overview={overview} isLoading={status.isLoading} />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-10">
          <div className="flex flex-col gap-4 rounded-xl text-card-foreground shadow-2xs lg:col-span-7">
            <ChartSalesArea
              overview={overview}
              range={range}
              onRangeChange={setRange}
              isLoading={status.isLoading}
            />
          </div>
          <div className="flex flex-col gap-4 lg:col-span-3">
            <LatestOrdersCard
              orders={overview?.latestOrders}
              isLoading={status.isLoading}
            />
          </div>
        </div>

        <div className="rounded-xl border bg-card p-4 text-card-foreground shadow-2xs md:p-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold tracking-tight text-card-foreground">
              Latest Orders
            </h2>
            <p className="text-xs text-card-foreground">
              Daftar transaksi dan status pesanan terbaru di toko Coffesy.
            </p>
          </div>
          <RecentOrdersTable
            orders={overview?.latestOrders}
            isLoading={status.isLoading}
          />
        </div>
      </div>
    </div>
  );
}
