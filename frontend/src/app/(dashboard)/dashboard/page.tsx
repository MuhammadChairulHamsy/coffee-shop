"use client";

import * as React from "react";
import { useDashboardOverview } from "@/hooks/use-dashboard";

import { SectionCards } from "@/components/section-cards";
import { ChartSalesArea } from "@/components/chart-sales-area";
import { LatestOrdersCard } from "./components/latest-order-card";
import { TopProductsTable } from "@/components/top-products-table";
import { useDashboardUI } from "@/hooks/use-dashboard-ui";
import { DashboardHeaderActions } from "./components/dashboard-header-actions";


export default function DashboardPage() {
  const {
    range,
    setRange,
    startDate,
    endDate,
    isExporting,
    handleExport,
  } = useDashboardUI("7d");

  const { overview, status } = useDashboardOverview(range);

  return (
    <div className="flex flex-1 flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <h1 className="font-playfair text-sidebar-foreground text-3xl font-bold tracking-wider">
              Dashboard
            </h1>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-900/50 bg-orange-950/30 px-3 py-1 text-[11px] font-medium text-orange-400">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
              </span>
              Live Roastery Node
            </span>
          </div>

          <p className="text-sm text-sidebar-foreground">
            Ringkasan operasional roasting, penjualan kopi, dan alur order
            langsung Coffesy Hub.
          </p>
        </div>

        <DashboardHeaderActions
          range={range}
          onRangeChange={setRange}
          startDate={startDate}
          endDate={endDate}
          onExport={handleExport}
          isExporting={isExporting}
        />
      </div>

      {/* Content */}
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
              Top Selling Coffee Products
            </h2>
            <p className="text-xs text-card-foreground">
              Katalog biji kopi terlaris berdasarkan perputaran inventaris dan
              volume pesanan.
            </p>
          </div>
          <TopProductsTable
            products={overview?.topProducts}
            isLoading={status.isLoading}
          />
        </div>
      </div>
    </div>
  );
}