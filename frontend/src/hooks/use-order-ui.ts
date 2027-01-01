"use client";

import * as React from "react";
import type { Order } from "@/schemas/order.schema";
import type {
  OrderCourierFilter,
  OrderRangeFilter,
} from "@/constants/order-filter";
import { orderService } from "@/services/order.service";
import { toast } from "sonner";
import { useDebounce } from "./use-debounce";

export type OrderStatusTab =
  | "all"
  | "pending"
  | "confirmed"
  | "roasting"
  | "shipping"
  | "completed"
  | "cancelled";

type UseOrderUIOptions = {
  debouncedSearch?: string;
};

export function useOrderUI(options: UseOrderUIOptions = {}) {
  const [activeTab, setActiveTab] = React.useState<OrderStatusTab>("all");
  const [search, setSearch] = React.useState("");
  const [range, setRange] = React.useState<OrderRangeFilter>("all");
  const [courier, setCourier] = React.useState<OrderCourierFilter>("all");
  const [page, setPage] = React.useState(1);
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);
  const [isPrinting, setIsPrinting] = React.useState(false);

  const debouncedSearch = useDebounce(search, 300);

  const handleTabChange = React.useCallback((tab: OrderStatusTab) => {
    setActiveTab(tab);
    setPage(1);
  }, []);

  const handleViewDetail = React.useCallback((order: Order) => {
    setSelectedOrder(order);
  }, []);

  const handleCloseDetail = React.useCallback(() => {
    setSelectedOrder(null);
  }, []);

  const handlePrintMassLabels = React.useCallback(async () => {
    try {
      setIsPrinting(true);
      const searchValue = options.debouncedSearch ?? search;

      await orderService.printLabels({
        status: activeTab === "all" ? undefined : activeTab,
        search: searchValue || undefined,
        range: range === "all" ? undefined : range,
        courier: courier === "all" ? undefined : courier,
      });
    } catch (error) {
      console.error("Gagal cetak label massal:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Gagal menyiapkan label resi massal",
      );
    } finally {
      setIsPrinting(false);
    }
  }, [activeTab, courier, options.debouncedSearch, range, search]);

  return {
    activeTab,
    setActiveTab,
    handleTabChange,
    search,
    setSearch,
    debouncedSearch,
    range,
    setRange,
    courier,
    setCourier,
    page,
    setPage,
    selectedOrder,
    handleViewDetail,
    handleCloseDetail,
    isPrinting,
    handlePrintMassLabels,
  };
}
