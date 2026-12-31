"use client";

import * as React from "react";
import type { Order } from "@/schemas/order.schema";
import type {
  OrderCourierFilter,
  OrderRangeFilter,
} from "@/constants/order-filter";

export type OrderStatusTab =
  | "all"
  | "pending"
  | "confirmed"
  | "roasting"
  | "shipping"
  | "completed"
  | "cancelled";

export function useOrderUI() {
  const [activeTab, setActiveTab] = React.useState<OrderStatusTab>("all");
  const [search, setSearch] = React.useState("");
  const [range, setRange] = React.useState<OrderRangeFilter>("all");
  const [courier, setCourier] = React.useState<OrderCourierFilter>("all");
  const [page, setPage] = React.useState(1);
  const [selectedOrder, setSelectedOrder] = React.useState<Order | null>(null);

  const handleTabChange = React.useCallback((tab: OrderStatusTab) => {
    setActiveTab(tab);
    setPage(1);
  }, []);

  const handleReset = React.useCallback(() => {
    setSearch("");
    setRange("all");
    setCourier("all");
    setActiveTab("all");
    setPage(1);
  }, []);

  const handleViewDetail = React.useCallback((order: Order) => {
    setSelectedOrder(order);
  }, []);

  const handleCloseDetail = React.useCallback(() => {
    setSelectedOrder(null);
  }, []);

  return {
    activeTab,
    setActiveTab,
    handleTabChange,
    search,
    setSearch,
    range,
    setRange,
    courier,
    setCourier,
    page,
    setPage,
    selectedOrder,
    handleViewDetail,
    handleCloseDetail,
    handleReset,
  };
}