"use client";

import * as React from "react";
import {
  Plus,
  LayoutGrid,
  List,
  Download,
  RefreshCw,
  Trash2,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePromos, usePromoStats } from "@/hooks/use-promo";
import { useDebounce } from "@/hooks/use-debounce";
import { SearchBar } from "../components/search-bar";
import { usePromoUI } from "@/hooks/use-promo-ui";
import { PromoTable } from "../components/promos/promo-table";
import { PromoStatCards } from "../components/promos/promo-stat-cards";
import { FilterSelect } from "../components/filter-select";
import {
  PROMO_STATUS_OPTIONS,
  PROMO_TYPE_OPTIONS,
  type PromoTypeFilter,
} from "@/constants/promo-filters";
import { PromoStatus } from "@/schemas/promo.schema";
import { PromoFormDialog } from "../components/promos/promo-form-dialog";
import { PromoDeleteDialog } from "../components/promos/promo-delete-dialog";
import { BulkDeleteDialog } from "../components/promos/bulk-delete-dialog";
import { ViewToggle } from "../components/view-toggle";
import { PromoGrid } from "../components/promos/promo-grid";
import { PromoGridSkeleton } from "../components/promos/promo-grid-skeleton";

export default function SpecialOffersPage() {
  const {
    stats,
    isLoading: isLoadingStats,
    isError: isErrorStats,
    error: errorStats,
  } = usePromoStats();
  const ui = usePromoUI();

  const debouncedSearch = useDebounce(ui.search, 300);

  // Fetch data
  const { promos, meta, status, error, refetch } = usePromos({
    page: ui.page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: ui.statusFilter,
    type: ui.typeFilter,
  });

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.statusFilter, ui.typeFilter]);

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
            onClick={ui.handleExport}
            disabled={ui.isExporting}
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            {ui.isExporting ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Download className="mr-2 size-4" />
            )}
            {ui.isExporting ? "Mengekspor..." : "Export Data"}
          </Button>
          <Button
            onClick={() => {
              ui.setEditingPromo(null);
              ui.setIsFormOpen(true);
            }}
            className="bg-white text-black hover:bg-neutral-200"
          >
            <Plus className="mr-2 h-4 w-4" /> Buat Promo Baru
          </Button>
        </div>
      </div>

      <PromoStatCards
        stats={stats}
        isLoading={isLoadingStats}
        isError={isErrorStats}
        error={errorStats}
      />

      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Cari kode promo, nama kampanye..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect<PromoStatus | "all">
            value={ui.statusFilter}
            onValueChange={ui.setStatusFilter}
            options={PROMO_STATUS_OPTIONS}
          />
          <FilterSelect<PromoTypeFilter>
            value={ui.typeFilter}
            onValueChange={ui.setTypeFilter}
            options={PROMO_TYPE_OPTIONS}
          />

          <ViewToggle value={ui.view} onChange={ui.setView} />
        </div>
      </div>

      {ui.selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-3 px-4 animate-in fade-in slide-in-from-top-2">
          <span className="text-sm text-emerald-400 font-medium">
            {ui.selectedIds.length} Promo dipilih
          </span>
          <div className="flex gap-2">
            <Button
              variant="destructive"
              size="sm"
              onClick={ui.handleBulkDeleteClick}
              className="h-8 cursor-pointer"
            >
              <Trash2 className="mr-2 size-3.5" /> Hapus Terpilih
            </Button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-sidebar-foreground">
        <span>
          Menampilkan {promos.length} promos
          {ui.selectedIds.length > 0 && ` · ${ui.selectedIds.length} dipilih`}
        </span>
        {status.isFetching && <span>· Memuat…</span>}
      </div>

      {/* 3. DATA TABLE */}
      {ui.view === "list" ? (
        <PromoTable
          promos={promos}
          meta={meta}
          isLoading={status.isLoading}
          isError={status.isError}
          error={error}
          onRetry={refetch}
          page={ui.page}
          onPageChange={ui.setPage}
          onEdit={ui.handleEdit}
          onDelete={ui.handleDelete}
          selectedIds={ui.selectedIds}
          onSelectOne={ui.handleSelectOne}
          onSelectAll={(checked) => ui.handleSelectAll(promos, checked)}
        />
      ) : (
        <>
          {status.isLoading && <PromoGridSkeleton />}
          {!status.isLoading && status.isError && error && (
            <div className="flex h-32 items-center justify-center text-rose-400">
              Gagal memuat data: {error.message}
            </div>
          )}
          {!status.isLoading && !status.isError && promos.length === 0 && (
            <div className="flex h-32 items-center justify-center text-neutral-500">
              Tidak ada promo ditemukan.
            </div>
          )}
          {!status.isLoading && !status.isError && promos.length > 0 && (
            <PromoGrid
              promos={promos}
              onEdit={ui.handleEdit}
              onDelete={ui.handleDelete}
            />
          )}
        </>
      )}

      <PromoFormDialog
        open={ui.isFormOpen}
        onOpenChange={ui.setIsFormOpen}
        promo={ui.editingPromo}
      />

      <PromoDeleteDialog
        promo={ui.deletingPromo}
        open={ui.isDeleteOpen}
        onOpenChange={(open) => {
          ui.setIsDeleteOpen(open);
        }}
      />

      <BulkDeleteDialog
        open={ui.isBulkDeleteOpen}
        onOpenChange={ui.setIsBulkDeleteOpen}
        count={ui.selectedIds.length}
        onConfirm={() => ui.executeBulkDelete(refetch)}
        isPending={ui.isDeleting}
      />
    </div>
  );
}
