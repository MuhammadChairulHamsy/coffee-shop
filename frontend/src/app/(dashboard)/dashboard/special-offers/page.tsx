"use client";

import * as React from "react";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  LayoutGrid,
  List,
  Download,
  Ticket,
  TrendingUp,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { usePromos, usePromoStats } from "@/hooks/use-promo";
import { useDebounce } from "@/hooks/use-debounce";
import { formatIDR } from "@/utils/format";
import type { Promo } from "@/schemas/promo.schema";

export default function SpecialOffersPage() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Fetch data
  const { promos, meta, isLoading } = usePromos({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: "all"
  });
  const { stats, isLoading: isLoadingStats } = usePromoStats();

  return (
    <div className="space-y-6">
      {/* 1. HEADER */}
      <PageHeader />

      {/* 2. FILTER & SEARCH BAR */}
      <Toolbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* 3. DATA TABLE */}
      <PromoTable promos={promos} isLoading={isLoading} />

      {/* 4. FOOTER / PAGINATION */}
      <TableFooter meta={meta} page={page} setPage={setPage} />

      {/* 5. STAT CARDS (BOTTOM) */}
      <StatCards stats={stats} isLoading={isLoadingStats} />
    </div>
  );
}

/* =========================================
   SUB-COMPONENTS
   ========================================= */

function PageHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <div>
        <p className="text-xs text-neutral-500">Dashboard &gt; Promo & Diskon</p>
        <h1 className="font-playfair text-3xl font-bold text-white mt-1">
          Promo & Diskon
        </h1>
        <p className="text-sm text-neutral-400">
          Kelola kode voucher, kampanye diskon musiman, dan penawaran bundel biji kopi specialty.
        </p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" className="border-neutral-800 bg-transparent text-neutral-300">
          <Download className="mr-2 h-4 w-4" /> Export Data
        </Button>
        <Button className="bg-white text-black hover:bg-neutral-200">
          <Plus className="mr-2 h-4 w-4" /> Buat Promo Baru
        </Button>
      </div>
    </div>
  );
}

function Toolbar({
  searchQuery,
  setSearchQuery,
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
        <input
          type="text"
          placeholder="Cari kode promo, nama kampanye..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-neutral-800 bg-[#1A1A1A] py-2 pl-9 pr-3 text-sm text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
        />
      </div>
      <div className="flex items-center gap-2 sm:ml-auto">
        <Button variant="outline" className="border-neutral-800 bg-[#1A1A1A] text-xs text-neutral-300">
          Status: Semua Promo
        </Button>
        <Button variant="outline" className="border-neutral-800 bg-[#1A1A1A] text-xs text-neutral-300">
          Tipe: Semua Diskon
        </Button>
        <div className="flex items-center rounded-lg border border-neutral-800 bg-[#1A1A1A] p-1">
          <button className="rounded p-1.5 text-neutral-400 hover:text-white"><List className="h-4 w-4" /></button>
          <button className="rounded bg-neutral-800 p-1.5 text-white"><LayoutGrid className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}

function PromoTable({ promos, isLoading }: { promos: Promo[]; isLoading: boolean }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-[#0F0F0F] overflow-hidden">
      <table className="w-full text-left text-sm text-neutral-300">
        <thead className="border-b border-neutral-800 bg-[#141414] text-[10px] uppercase tracking-wider text-neutral-500">
          <tr>
            <th className="w-10 px-4 py-4"><Checkbox className="border-neutral-700" /></th>
            <th className="px-4 py-4 font-medium">Kode & Nama Promo</th>
            <th className="px-4 py-4 font-medium">Tipe Diskon</th>
            <th className="px-4 py-4 font-medium">Nilai Potongan</th>
            <th className="px-4 py-4 font-medium">Penggunaan</th>
            <th className="px-4 py-4 font-medium">Masa Berlaku</th>
            <th className="px-4 py-4 font-medium">Status</th>
            <th className="px-4 py-4 text-right font-medium">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-800/60">
          {isLoading ? (
            <tr>
              <td colSpan={8} className="py-10 text-center text-neutral-500">Memuat data...</td>
            </tr>
          ) : promos.length === 0 ? (
            <tr>
              <td colSpan={8} className="py-10 text-center text-neutral-500">Tidak ada promo ditemukan.</td>
            </tr>
          ) : (
            promos.map((promo) => <PromoRow key={promo.id} promo={promo} />)
          )}
        </tbody>
      </table>
    </div>
  );
}

function PromoRow({ promo }: { promo: Promo }) {
  // Hitung persentase penggunaan
  const usagePercent = promo.usageLimit > 0 
    ? Math.min(100, Math.round((promo.usedCount / promo.usageLimit) * 100)) 
    : 0;

  // Tentukan status berdasarkan tanggal atau isActive
  const now = new Date();
  const start = new Date(promo.startDate);
  const end = new Date(promo.endDate);
  
  let statusLabel = "Aktif";
  let statusColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
  
  if (!promo.isActive) {
    statusLabel = "Berakhir";
    statusColor = "bg-neutral-800 text-neutral-400 border-neutral-700";
  } else if (now < start) {
    statusLabel = "Terjadwal";
    statusColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
  } else if (now > end) {
    statusLabel = "Berakhir";
    statusColor = "bg-neutral-800 text-neutral-400 border-neutral-700";
  }

  return (
    <tr className="hover:bg-white/[0.02] transition-colors">
      <td className="px-4 py-4"><Checkbox className="border-neutral-700" /></td>
      
      {/* Kode & Nama */}
      <td className="px-4 py-4">
        <div className="font-mono font-bold text-white text-xs">{promo.code}</div>
        <div className="text-xs text-neutral-400 mt-0.5">{promo.name}</div>
      </td>

      {/* Tipe Diskon */}
      <td className="px-4 py-4 text-xs text-neutral-300 capitalize">
        {promo.type === "PERCENTAGE" ? "Persentase" : "Nominal"}
      </td>

      {/* Nilai Potongan */}
      <td className="px-4 py-4 font-bold text-white text-xs">
        {promo.type === "PERCENTAGE" ? `${promo.value}%` : formatIDR(promo.value)}
      </td>

      {/* Penggunaan + Progress Bar */}
      <td className="px-4 py-4">
        <div className="flex flex-col gap-1.5 max-w-[140px]">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white">{promo.usedCount} / {promo.usageLimit}</span>
            <span className="text-[10px] text-neutral-500">{usagePercent}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-neutral-800 overflow-hidden">
            <div 
              className={cn("h-full rounded-full", usagePercent >= 100 ? "bg-neutral-500" : "bg-emerald-500")}
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>
      </td>

      {/* Masa Berlaku */}
      <td className="px-4 py-4 text-xs text-neutral-400">
        <div>{new Date(promo.startDate).toLocaleDateString("id-ID", { day: '2-digit', month: 'short', year: 'numeric' })}</div>
        <div className="text-[10px] text-neutral-500">s/d {new Date(promo.endDate).toLocaleDateString("id-ID", { day: '2-digit', month: 'short', year: 'numeric' })}</div>
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold", statusColor)}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {statusLabel}
        </span>
      </td>

      {/* Aksi */}
      <td className="px-4 py-4 text-right">
        <div className="flex items-center justify-end gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7 text-neutral-400 hover:text-white">
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 text-neutral-400 hover:text-white">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </td>
    </tr>
  );
}

function TableFooter({ meta, page, setPage }: any) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
      <span>Menampilkan {meta?.total ?? 0} promo</span>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)} className="h-8 text-neutral-400">Sebelumnya</Button>
        <Button variant="ghost" size="sm" className="h-8 w-8 bg-white text-black font-bold">{page}</Button>
        <Button variant="ghost" size="sm" disabled={page >= (meta?.totalPages ?? 1)} onClick={() => setPage(page + 1)} className="h-8 text-neutral-400">Berikutnya</Button>
      </div>
    </div>
  );
}

function StatCards({ stats, isLoading }: { stats: any; isLoading: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {/* Promo Aktif */}
      <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-5">
        <div className="flex items-center justify-between text-xs text-neutral-400">
          <span>PROMO AKTIF SAAT INI</span>
          <Tag className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="mt-3">
          {isLoading ? <div className="h-8 w-24 animate-pulse bg-neutral-800" /> : (
            <>
              <h3 className="text-2xl font-bold text-white">{stats?.activePromos ?? 0} Kampanye</h3>
              <p className="text-xs text-emerald-500 mt-1">+2 baru bulan ini</p>
            </>
          )}
        </div>
      </div>

      {/* Total Penggunaan */}
      <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-5">
        <div className="flex items-center justify-between text-xs text-neutral-400">
          <span>TOTAL PENGGUNAAN KUPON</span>
          <Ticket className="h-4 w-4 text-orange-400" />
        </div>
        <div className="mt-3">
          {isLoading ? <div className="h-8 w-24 animate-pulse bg-neutral-800" /> : (
            <>
              <h3 className="text-2xl font-bold text-white">{stats?.totalUsage.toLocaleString("id-ID") ?? 0} Kali</h3>
              <p className="text-xs text-neutral-500 mt-1">Tingkat konversi 18.4%</p>
            </>
          )}
        </div>
      </div>

      {/* Pendapatan dari Promo */}
      <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-5">
        <div className="flex items-center justify-between text-xs text-neutral-400">
          <span>PENDAPATAN DARI PROMO</span>
          <TrendingUp className="h-4 w-4 text-emerald-500" />
        </div>
        <div className="mt-3">
          {isLoading ? <div className="h-8 w-32 animate-pulse bg-neutral-800" /> : (
            <>
              <h3 className="text-2xl font-bold text-white">{formatIDR(stats?.totalDiscount ?? 0)}</h3>
              <p className="text-xs text-emerald-500 mt-1">+14.2% vs bulan lalu</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}