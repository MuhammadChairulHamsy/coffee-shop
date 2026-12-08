"use client";

import * as React from "react";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Ticket,
  CheckCircle2,
  TrendingUp,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  PROMO_TABS,
  PROMO_STATS,
  MOCK_PROMOS,
} from "@/constants/special-offers-dashboard-data";

export default function SpecialOffersPage() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  // Filter Logic
  const filteredPromos = React.useMemo(() => {
    let result = MOCK_PROMOS;
    if (activeTab !== "all") {
      result = result.filter((p) => p.status.toLowerCase() === activeTab);
    }
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return result;
  }, [activeTab, searchQuery]);

  return (
    <div className="space-y-6 ">
      
      {/* ================= 1. HEADER ================= */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-sidebar-foreground">
            Promo & Diskon
          </h1>
          <p className="text-sm text-sidebar-foreground">
            Kelola kupon potongan harga dan penawaran spesial Anda.
          </p>
        </div>
        <Button className="w-fit rounded-full bg-background text-xs font-semibold text-foreground hover:bg-neutral-200">
          <Plus className="mr-2 h-4 w-4" /> Buat Promo Baru
        </Button>
      </div>

      {/* ================= 2. STAT CARDS ================= */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PROMO_STATS.map((stat, idx) => (
          <div
            key={stat.label}
            className="flex flex-col justify-between rounded-2xl border border-border/40 bg-[#1A1A1A] p-5"
          >
            <div className="flex items-start justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                {stat.label}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-neutral-300">
                {idx === 0 ? <Ticket className="h-4 w-4" /> : idx === 1 ? <CheckCircle2 className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
              <p className="mt-1 text-xs text-neutral-500">{stat.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ================= 3. TABS & TOOLBAR ================= */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-border/40 scrollbar-hide">
          {PROMO_TABS.map((tab) => (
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
              <span
                className={cn(
                  "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px]",
                  activeTab === tab.id
                    ? "bg-black text-white"
                    : "bg-neutral-800 text-neutral-300"
                )}
              >
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              placeholder="Cari kode promo atau nama kampanye..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border/40 bg-[#1A1A1A] py-2 pl-9 pr-3 text-sm text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
            />
          </div>
          <Button variant="outline" className="h-9 gap-2 rounded-lg border-border/40 bg-[#1A1A1A] text-xs text-neutral-300">
            <Filter className="h-4 w-4" /> Filter Tipe
          </Button>
        </div>
      </div>

      {/* ================= 4. DATA TABLE ================= */}
      <div className="rounded-xl border border-border/40 bg-[#141414] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-neutral-300">
            <thead className="border-b border-border/40 bg-[#1A1A1A] text-[10px] uppercase tracking-wider text-neutral-500">
              <tr>
                <th className="px-5 py-4 font-medium">Kode & Nama Promo</th>
                <th className="px-5 py-4 font-medium">Tipe & Nilai</th>
                <th className="px-5 py-4 font-medium">Min. Belanja</th>
                <th className="px-5 py-4 font-medium">Penggunaan</th>
                <th className="px-5 py-4 font-medium">Periode</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {filteredPromos.map((promo) => (
                <tr key={promo.id} className="hover:bg-white/2">
                  <td className="px-5 py-4">
                    <div className="font-mono font-bold text-white bg-neutral-800 px-2 py-1 rounded w-fit mb-1 text-xs">
                      {promo.code}
                    </div>
                    <div className="text-xs text-neutral-400">{promo.name}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-white">{promo.value}</div>
                    <div className="text-xs text-neutral-500">{promo.type}</div>
                  </td>
                  <td className="px-5 py-4 text-neutral-300">{promo.minSpend}</td>
                  <td className="px-5 py-4">
                    <div className="text-white">{promo.usage}</div>
                    <div className="text-xs text-emerald-500">Kupon terpakai</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5 text-xs text-neutral-300">
                      <Calendar className="h-3 w-3 text-neutral-500" />
                      {promo.startDate} - {promo.endDate}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={cn("inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-bold", promo.statusColor)}>
                      {promo.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-500 hover:text-white">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPromos.length === 0 && (
          <div className="p-10 text-center text-neutral-500">
            Tidak ada promo yang cocok dengan pencarian Anda.
          </div>
        )}
      </div>
    </div>
  );
}