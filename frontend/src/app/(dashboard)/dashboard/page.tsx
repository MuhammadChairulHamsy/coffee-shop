"use client";

import * as React from "react";
import {
  Calendar,
  Download,
  SlidersHorizontal,
} from "lucide-react";
import { useDashboardOverview } from "@/hooks/use-dashboard";
import type { DashboardRange } from "@/schemas/dashboard.schema";
import { formatDate } from "@/utils/format";
import { SectionCards } from "@/components/section-cards";
import { ChartSalesArea } from "@/components/chart-sales-area";
import { LatestOrdersCard } from "./components/latest-order-card";
import { TopProductsTable } from "@/components/top-products-table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const RANGE_DAYS: Record<DashboardRange, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
};

const RANGE_LABEL: Record<DashboardRange, string> = {
  "7d": "7 Hari Terakhir",
  "30d": "30 Hari Terakhir",
  "90d": "3 Bulan Terakhir",
};

export default function DashboardPage() {
  const [range, setRange] = React.useState<DashboardRange>("7d");
  const { overview, status } = useDashboardOverview(range);

  // Hitung rentang tanggal sesuai range
  const { startDate, endDate } = React.useMemo(() => {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - (RANGE_DAYS[range] - 1));
    return {
      startDate: start.toISOString(),
      endDate: end.toISOString(),
    };
  }, [range]);

  const handleExport = () => {
    // sementara: arahkan ke endpoint export dashboard (jika ada)
    window.open(
      `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/api/dashboard/export?range=${range}`,
      "_blank",
    );
  };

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
              Live Coffesy
            </span>
          </div>

          <p className="text-sm text-sidebar-foreground">
            Ringkasan operasional roasting, penjualan kopi, dan alur order
            langsung Coffesy Hub.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Date range picker */}
          <Select
            value={range}
            onValueChange={(v) => {
              if (v) setRange(v as DashboardRange);
            }}
          >
            <SelectTrigger className="h-10 gap-2 rounded-full border-border/60 bg-muted/30 px-4 text-xs font-medium text-sidebar-foreground">
              <Calendar className="size-3.5 text-orange-400" />
              <SelectValue>
                {`${formatDate(startDate)} – ${formatDate(endDate)}`}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              {(["7d", "30d", "90d"] as DashboardRange[]).map((r) => (
                <SelectItem key={r} value={r} className="text-xs">
                  {RANGE_LABEL[r]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Export CSV */}
          <Button
            variant="outline"
            onClick={handleExport}
            className="h-10 gap-2 rounded-full border-border/60 bg-muted/30 px-4 text-xs font-medium text-sidebar-foreground hover:bg-muted/60"
          >
            <Download className="size-3.5" />
            Export CSV
          </Button>

          {/* Filter / settings */}
          <Button
            variant="outline"
            size="icon"
            aria-label="Filter dashboard"
            className="size-10 rounded-full border-border/60 bg-muted/30 text-sidebar-foreground hover:bg-muted/60"
          >
            <SlidersHorizontal className="size-4" />
          </Button>
        </div>
      </div>

      {/* Main */}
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