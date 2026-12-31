"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useDebounce } from "@/hooks/use-debounce";
import { useOrders, useOrderStats } from "@/hooks/use-orders";
import { useOrderUI } from "@/hooks/use-order-ui";
import { OrderStats } from "../components/orders/order-stats";
import { OrderTabs } from "../components/orders/order-tabs";
import { OrderTable } from "../components/orders/order-table";
import { FilterSelect } from "../components/filter-select";
import {
  ORDER_COURIER_OPTIONS,
  ORDER_RANGE_OPTIONS,
} from "@/constants/order-filter";
import { SearchBar } from "../components/search-bar";
import { toast } from "sonner";
import { Order } from "@/schemas/order.schema";
import { Plus } from "lucide-react";
import { orderService } from "@/services/order.service";

export default function OrdersPage() {
  const { stats, isLoading } = useOrderStats();
  const ui = useOrderUI();
  const debouncedSearch = useDebounce(ui.search, 300);

  const { orders, meta, status, error, refetch } = useOrders({
    page: ui.page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: ui.activeTab === "all" ? undefined : ui.activeTab,
    range: ui.range === "all" ? undefined : ui.range,
    courier: ui.courier === "all" ? undefined : ui.courier,
  });

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.activeTab, ui.range, ui.courier]);

  const handlePrintMassLabels = async () => {
    try {
      await orderService.printLabels({
        status: ui.activeTab === "all" ? undefined : ui.activeTab,
        search: debouncedSearch || undefined,
        range: ui.range === "all" ? undefined : ui.range,
        courier: ui.courier === "all" ? undefined : ui.courier,
      });
    } catch (error) {
      toast.error("Gagal menyiapkan label resi massal");
    }
  };

  const handlePrintLabel = (order: Order) => {
    // TODO: integrasi cetak resi (window.print / endpoint PDF)
    toast.info(`Menyiapkan label resi untuk #${order.orderNumber}`);
  };

  const handleMore = (order: Order) => {
    // TODO: buka dropdown aksi (ubah status, batal, dll.)
    toast.info(`Aksi untuk #${order.orderNumber}`);
  };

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
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={handlePrintMassLabels}
            className="rounded-full border-border/50 text-xs"
          >
            Cetak Label Resi Massal
          </Button>
          <Button className="rounded-full bg-[#1C130C] text-xs text-white hover:bg-[#3d1c11]">
            Export CSV / Rekapitulasi
          </Button>
          <Button className="rounded-full bg-white text-xs text-black hover:bg-neutral-200">
            <Plus className="mr-2 size-3.5" /> Buat Pesanan Manual
          </Button>
        </div>
      </div>

      <OrderStats stats={stats} isLoading={isLoading} />

      <OrderTabs activeTab={ui.activeTab} onTabChange={ui.handleTabChange} />

      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Cari nomor order (#ORD-...), nama pelanggan, atau kota..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            value={ui.range}
            onValueChange={ui.setRange}
            options={ORDER_RANGE_OPTIONS}
            indicator="chevron"
          />
          <FilterSelect
            value={ui.courier}
            onValueChange={ui.setCourier}
            options={ORDER_COURIER_OPTIONS}
            indicator="chevron"
          />
        </div>
      </div>
      <OrderTable
        orders={orders}
        meta={meta}
        page={ui.page}
        onPageChange={ui.setPage}
        isLoading={status.isLoading}
        onRetry={refetch}
        isError={status.isError}
        error={error}
        onDetail={ui.handleViewDetail}
        onPrint={handlePrintLabel}
        onMore={handleMore}
      />
    </div>
  );
}
