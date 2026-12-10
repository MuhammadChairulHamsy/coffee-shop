"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { MOCK_ORDERS } from "@/constants/orders-data";
import { OrderStats } from "../components/orders/order-stats";
import { OrderTabs } from "../components/orders/order-tabs";
import { OrderFilters } from "../components/orders/order-filters";
import { OrderTable } from "../components/orders/order-table";


export default function OrdersPage() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const isLoading = false; // Nanti bisa diganti dengan useQuery

  const filteredOrders = React.useMemo(() => {
    if (activeTab === "all") return MOCK_ORDERS;
    return MOCK_ORDERS.filter(
      (order) =>
        order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  return (
    <div className="space-y-6">
      {/* 1. Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-inter text-2xl font-bold tracking-tight text-sidebar-foreground">
            Daftar Pesanan
          </h1>
          <p className="text-sm text-sidebar-foreground">
            Kelola status transaksi, roasting, dan pengiriman pesanan pelanggan.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" className="rounded-full border-border/50 text-xs">
            Cek Label Reset Mandiri
          </Button>
          <Button className="rounded-full bg-[#1C130C] text-xs text-white hover:bg-[#3d1c11]">
            Export CSV / Resi Pengiriman
          </Button>
        </div>
      </div>

      {/* 2. Stat Cards */}
      <OrderStats />

      {/* 3. Tabs & Filters */}
      <div className="space-y-4">
        <OrderTabs activeTab={activeTab} onTabChange={setActiveTab} />
        <OrderFilters searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </div>

      {/* 4. Data Table */}
      <OrderTable orders={filteredOrders} isLoading={isLoading} />
    </div>
  );
}