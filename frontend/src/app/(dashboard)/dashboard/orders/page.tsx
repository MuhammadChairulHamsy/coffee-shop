"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useDebounce } from "@/hooks/use-debounce";
import { useOrders } from "@/hooks/use-orders";
import { useOrderUI } from "@/hooks/use-order-ui";
import { OrderStats } from "../components/orders/order-stats";
import { OrderTabs } from "../components/orders/order-tabs";
import { OrderFilters } from "../components/orders/order-filters";
import { OrderTable } from "../components/orders/order-table";

export default function OrdersPage() {
  const ui = useOrderUI();
  const debouncedSearch = useDebounce(ui.search, 300);

  const { orders, meta, status, error, refetch } = useOrders({
    page: ui.page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: ui.activeTab === "all" ? undefined : ui.activeTab,
    range: ui.range === "all" ? undefined : ui.range,
  });

  React.useEffect(() => {
    ui.setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, ui.activeTab, ui.range]);

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-inter text-2xl font-bold tracking-tight text-sidebar-foreground">
            Daftar Pesanan
          </h1>
          <p className="text-sm text-sidebar-foreground/70">
            Pantau pesanan e-commerce, batch sangrai terjadwal, faktur B2B, dan
            status kurir logistik secara real-time.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            className="rounded-full border-border/50 text-xs"
          >
            Cetak Label Resi Massal
          </Button>
          <Button className="rounded-full bg-[#1C130C] text-xs text-white hover:bg-[#3d1c11]">
            Export CSV / Rekapitulasi
          </Button>
        </div>
      </div>

      <OrderStats />

      <OrderTabs activeTab={ui.activeTab} onTabChange={ui.handleTabChange} />

      <OrderFilters
        searchQuery={ui.search}
        onSearchChange={ui.setSearch}
        range={ui.range}
        onRangeChange={ui.setRange}
        courier="all"
        onCourierChange={() => {}}
        onReset={ui.handleReset}
      />

      <OrderTable
        orders={orders}
        meta={meta}
        page={ui.page}
        onPageChange={ui.setPage}
        isLoading={status.isLoading}
        onDetail={ui.handleViewDetail}
      />
    </div>
  );
}
