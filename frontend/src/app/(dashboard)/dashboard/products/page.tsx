"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2, PlusIcon, Trash2 } from "lucide-react";
import { SearchBar } from "@//app/(dashboard)/dashboard/components/search-bar";
import { FilterSelect } from "@/app/(dashboard)/dashboard/components/filter-select";
import { ViewToggle } from "@/app/(dashboard)/dashboard/components/view-toggle";
import ProductTable from "@/app/(dashboard)/dashboard/components/products/product-table";
import { ProductFormDialog } from "@/app/(dashboard)/dashboard/components/products/product-form-dialog";
import { ProductDeleteDialog } from "@/app/(dashboard)/dashboard/components/products/product-delete-dialog";
import { useProducts } from "@/hooks/use-products";
import { useDebounce } from "@/hooks/use-debounce";
import {
  PAGE_SIZE,
  PROFILE_OPTIONS,
  SORT_OPTIONS,
} from "@/constants/product-filters";
import type { ProductSort, RoastProfile } from "@/schemas/product.schema";
import { ProductGrid } from "../components/products/product-grid";
import { useProductUI } from "@/hooks/use-product-ui";
import { BulkDeleteDialog } from "../components/products/bulk-delete-dialog";
import { ProductGridSkeleton } from "../components/products/product-grid-skeleton";

export default function ProductsPage() {
  const ui = useProductUI();

  const debouncedSearch = useDebounce(ui.search, 300);

  // ✅ 2. Fetch data API
  const { products, meta, status, error, refetch } = useProducts({
    page: ui.page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    sort: ui.sort,
    profile: ui.profile,
  });

  // ✅ 3. Derived selection (tetap di sini karena butuh 'products' dari API)
  const selectedIds = React.useMemo(
    () => ui.pickedIds.filter((id) => products.some((p) => p.id === id)),
    [ui.pickedIds, products],
  );

  // ✅ 4. Reset page saat filter berubah
  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.sort, ui.profile, ui.setPage]);
  /* ---------- Render ---------- */
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-2xl text-sidebar-foreground font-bold tracking-tight">
            Katalog Produk Speciality
          </h1>
          <p className="text-sm text-sidebar-foreground">
            Kelola stok, harga, dan daftar produk kopi Coffeo.
          </p>
        </div>
        <div className="flex flex-row gap-2 lg:flex-col">
          <Button
            variant="outline"
            onClick={ui.handleExport}
            disabled={ui.isExporting}
            className="cursor-pointer"
          >
            {ui.isExporting ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Download className="mr-2 size-4" />
            )}
            {ui.isExporting ? "Mengekspor..." : "Export Data"}
          </Button>
          <Button onClick={ui.handleCreate}>
            <PlusIcon className="mr-1 size-4" /> New Product
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Search product..."
          />
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
          <FilterSelect<RoastProfile>
            value={ui.profile}
            onValueChange={ui.setProfile}
            options={PROFILE_OPTIONS}
            indicator="chevron"
          />
          <FilterSelect<ProductSort>
            value={ui.sort}
            onValueChange={ui.setSort}
            options={SORT_OPTIONS}
            indicator="sort"
          />
          <ViewToggle value={ui.view} onChange={ui.setView} />
        </div>
      </div>

        {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-3 px-4 animate-in fade-in slide-in-from-top-2">
          <span className="text-sm text-emerald-400 font-medium">
            {selectedIds.length} product dipilih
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

      {/* Info count */}
      <div className="flex items-center gap-2 text-xs text-sidebar-foreground">
        <span>
          Menampilkan {meta?.total ?? 0} produk
          {selectedIds.length > 0 && ` · ${selectedIds.length} dipilih`}
        </span>
        {status.isFetching && <span>· Memuat…</span>}
      </div>
      
      {ui.view === "list" ? (
        <ProductTable
          products={products}
          isLoading={status.isLoading}
          isError={status.isError}
          error={error}
          selectedIds={selectedIds}
          onSelectOne={ui.handleSelectOne}
          onSelectAll={(checked) => ui.handleSelectAll(products, checked)}
          onEdit={ui.handleEdit}
          onDelete={ui.handleDelete}
          onRetry={refetch}
          page={ui.page}
          totalPages={meta?.totalPages ?? 1}
          onPageChange={ui.setPage}
        />
      ) : (
        <>
          {status.isLoading && <ProductGridSkeleton />}

          {!status.isLoading && status.isError && error && (
            <div className="flex h-32 items-center justify-center text-rose-400">
              Gagal memuat produk: {error.message}
            </div>
          )}

          {!status.isLoading && !status.isError && products.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-neutral-500">
              Tidak ada produk ditemukan.
            </div>
          )}

          {!status.isLoading && !status.isError && products.length > 0 && (
            <ProductGrid
              products={products}
              onEdit={ui.handleEdit}
              onDelete={ui.handleDelete}
            />
          )}
        </>
      )}

      {/* Dialogs */}
      <ProductFormDialog
        open={ui.formOpen}
        onOpenChange={ui.setFormOpen}
        product={ui.editingProduct}
      />
      <ProductDeleteDialog
        product={ui.deletingProduct}
        open={ui.deleteOpen}
        onOpenChange={(open) => {
          ui.setDeleteOpen(open);
          if (!open) ui.setDeletingProduct(null);
        }}
      />

      <BulkDeleteDialog
        open={ui.isBulkDeleteOpen}
        onOpenChange={ui.setIsBulkDeleteOpen}
        count={selectedIds.length}
        onConfirm={() => ui.executeBulkDelete(refetch)}
        isPending={ui.isDeleting}
      />
    </div>
  );
}
