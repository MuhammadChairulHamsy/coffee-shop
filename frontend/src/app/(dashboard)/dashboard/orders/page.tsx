"use client";

import * as React from "react";
import {
  Wallet,
  Package,
  Flame,
  Search,
  Calendar,
  Truck,
  MoreVertical,
  MapPin,
  CheckCircle2,
  Box,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ORDER_STATS, ORDER_TABS, MOCK_ORDERS } from "@/constants/orders-data";

export default function OrdersPage() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  // Filter logic (bisa dikembangkan nanti)
  const filteredOrders = React.useMemo(() => {
    if (activeTab === "all") return MOCK_ORDERS;
    // Logika filter berdasarkan tab bisa ditambahkan di sini
    return MOCK_ORDERS.filter((order) => 
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) || 
      order.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* ================= 1. HEADER ================= */}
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

      {/* ================= 2. STAT CARDS ================= */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {ORDER_STATS.map((stat, index) => {
          const Icon = index === 0 ? Wallet : index === 1 ? Package : Flame;
          return (
            <div key={stat.title} className="flex flex-col justify-between rounded-2xl border border-border/40 bg-[#1A1A1A] p-5 shadow-sm dark:bg-neutral-900/60">
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  {stat.title}
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-neutral-300">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                  <p className="mt-1 text-xs text-neutral-500">{stat.subtitle}</p>
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded">
                  {stat.trend}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= 3. TABS & TOOLBAR ================= */}
      <div className="space-y-4">
        {/* Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/40 scrollbar-hide">
          {ORDER_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors",
                activeTab === tab.id
                  ? "bg-white text-black shadow-sm"
                  : "text-neutral-400 hover:text-white"
              )}
            >
              {tab.label}
              <span className={cn(
                "flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px]",
                activeTab === tab.id ? "bg-black text-white" : "bg-neutral-800 text-neutral-300"
              )}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Cari nama, no. pesanan, email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border/40 bg-[#1A1A1A] py-2 pl-9 pr-3 text-sm text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
            />
          </div>
          <Button variant="outline" className="h-9 gap-2 rounded-lg border-border/40 bg-[#1A1A1A] text-xs text-neutral-300">
            <Calendar className="h-4 w-4" /> 1 Okt 2024 - 31 Okt 2024
          </Button>
          <Button variant="outline" className="h-9 gap-2 rounded-lg border-border/40 bg-[#1A1A1A] text-xs text-neutral-300">
            <Truck className="h-4 w-4" /> Semua Kurir
          </Button>
          <Button variant="outline" className="h-9 gap-2 rounded-lg border-border/40 bg-[#1A1A1A] text-xs text-neutral-300">
            <Box className="h-4 w-4" /> Semua Produk
          </Button>
        </div>
      </div>

      {/* ================= 4. DATA TABLE ================= */}
      <div className="rounded-xl border border-border/40 bg-[#141414] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="border-b border-border/40 bg-[#1A1A1A] text-[10px] uppercase tracking-wider text-neutral-500">
              <tr>
                <th className="px-5 py-4 font-medium">No. Pesanan & Tanggal</th>
                <th className="px-5 py-4 font-medium">Pelanggan</th>
                <th className="px-5 py-4 font-medium w-1/4">Detail Item & Kopi</th>
                <th className="px-5 py-4 font-medium">Total Pembayaran</th>
                <th className="px-5 py-4 font-medium">Metode Pengiriman</th>
                <th className="px-5 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="group hover:bg-white/[0.02]">
                  
                  {/* Order ID & Date */}
                  <td className="px-5 py-4 align-top">
                    <div className="font-semibold text-white">{order.id}</div>
                    <div className="text-xs text-neutral-500 mt-1">{order.date} - {order.time}</div>
                    <div className="mt-2 inline-flex items-center rounded bg-orange-500/10 px-2 py-0.5 text-[10px] font-bold text-orange-500">
                      {order.status}
                    </div>
                  </td>

                  {/* Customer */}
                  <td className="px-5 py-4 align-top">
                    <div className="font-semibold text-white">{order.customer}</div>
                    <div className="text-xs text-neutral-500">{order.email}</div>
                  </td>

                  {/* Items */}
                  <td className="px-5 py-4 align-top">
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex flex-col border-l-2 border-primary/50 pl-3">
                          <span className="font-medium text-white">{item.name}</span>
                          <span className="text-[11px] text-neutral-500">{item.notes}</span>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-4 align-top">
                    <div className="font-semibold text-white">{order.amount}</div>
                    <div className="mt-2 inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-500">
                      <CheckCircle2 className="h-3 w-3" /> Lunas
                    </div>
                  </td>

                  {/* Shipping Method */}
                  <td className="px-5 py-4 align-top">
                    <div className="flex items-center gap-2 font-medium text-white">
                      <Truck className="h-4 w-4 text-neutral-500" />
                      {order.method}
                    </div>
                    <div className="mt-1 flex items-center gap-1 text-[11px] text-neutral-500">
                      <MapPin className="h-3 w-3" /> {order.location}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4 align-top text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-500 hover:text-white">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Empty State (Jika hasil pencarian kosong) */}
        {filteredOrders.length === 0 && (
          <div className="p-10 text-center text-neutral-500">
            Tidak ada pesanan yang cocok dengan pencarian Anda.
          </div>
        )}
      </div>

    </div>
  );
}