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
import { SearchBar } from "../components/search-bar";
import { usePromoUI } from "@/hooks/use-promo-ui";
import { PromoTable } from "../components/promos/promo-table";

export default function SpecialOffersPage() {
  const { stats, isLoading: isLoadingStats } = usePromoStats();
  const ui = usePromoUI();

  const debouncedSearch = useDebounce(ui.search, 300);

  // Fetch data
  const { promos, meta, status, error, refetch } = usePromos({
    page: ui.page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: ui.statusFilter === "all" ? undefined : ui.statusFilter,
  });

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-xs text-neutral-500">
            Dashboard &gt; Promo & Diskon
          </p>
          <h1 className="font-playfair text-3xl font-bold text-white mt-1">
            Promo & Diskon
          </h1>
          <p className="text-sm text-neutral-400">
            Kelola kode voucher, kampanye diskon musiman, dan penawaran bundel
            biji kopi specialty.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="border-neutral-800 bg-transparent text-neutral-300"
          >
            <Download className="mr-2 h-4 w-4" /> Export Data
          </Button>
          <Button className="bg-white text-black hover:bg-neutral-200">
            <Plus className="mr-2 h-4 w-4" /> Buat Promo Baru
          </Button>
        </div>
      </div>

      <StatCards stats={stats} isLoading={isLoadingStats} />

      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Cari kode promo, nama kampanye..."
          />
        </div>

        <div className="flex items-center rounded-lg border border-neutral-800 bg-[#1A1A1A] p-1">
          <button className="rounded p-1.5 text-neutral-400 hover:text-white">
            <List className="h-4 w-4" />
          </button>
          <button className="rounded bg-neutral-800 p-1.5 text-white">
            <LayoutGrid className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-sidebar-foreground">
        <span>
          Menampilkan {promos.length} promos
          {ui.selectedIds.length > 0 && ` · ${ui.selectedIds.length} dipilih`}
        </span>
        {status.isFetching && <span>· Memuat…</span>}
      </div>

      {/* 3. DATA TABLE */}
      <PromoTable
        promos={promos}
        meta={meta}
        isLoading={status.isLoading}
        isError={status.isError}
        error={error}
        onRetry={refetch}
        page={ui.page}
        onPageChange={ui.setPage}
        selectedIds={ui.selectedIds}
        onSelectOne={ui.handleSelectOne}
        onSelectAll={(checked) => ui.handleSelectAll(promos, checked)}
      />
     
    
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
          {isLoading ? (
            <div className="h-8 w-24 animate-pulse bg-neutral-800" />
          ) : (
            <>
              <h3 className="text-2xl font-bold text-white">
                {stats?.activePromos ?? 0} Kampanye
              </h3>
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
          {isLoading ? (
            <div className="h-8 w-24 animate-pulse bg-neutral-800" />
          ) : (
            <>
              <h3 className="text-2xl font-bold text-white">
                {stats?.totalUsage.toLocaleString("id-ID") ?? 0} Kali
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Tingkat konversi 18.4%
              </p>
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
          {isLoading ? (
            <div className="h-8 w-32 animate-pulse bg-neutral-800" />
          ) : (
            <>
              <h3 className="text-2xl font-bold text-white">
                {formatIDR(stats?.totalDiscount ?? 0)}
              </h3>
              <p className="text-xs text-emerald-500 mt-1">
                +14.2% vs bulan lalu
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
