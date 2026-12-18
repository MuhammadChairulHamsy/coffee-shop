"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2, PlusIcon, Trash2 } from "lucide-react";
import { CategoryStatCards } from "../components/categories/category-stat-cards";
import CategoryTable from "@/app/(dashboard)/dashboard/components/categories/category-table";
import { useCategories } from "@/hooks/use-categories";
import { useDebounce } from "@/hooks/use-debounce";
import { CategoryFormDialog } from "../components/categories/category-form-dialog";
import { CATEGORY_SORT_OPTIONS, PAGE_SIZE } from "@/constants/category-filters";
import { CategoryDeleteDialog } from "../components/categories/category-delete-dialog";
import { SearchBar } from "../components/search-bar";
import { FilterSelect } from "../components/filter-select";
import { useCategorieUI } from "@/hooks/use-categorie-ui";
import { BulkDeleteDialog } from "../components/categories/bulk-delete-dialog";

export default function CategoriesPage() {
  const ui = useCategorieUI();

  const debouncedSearch = useDebounce(ui.search, 300);

  /* ---------- Debounce & Data Fetching ---------- */
  const { categories, meta, status, error, refetch } = useCategories({
    page: ui.page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    sort: ui.sort,
  });

  /* ---------- Derived Selection ---------- */
  const selectedIds = React.useMemo(
    () => ui.pickedIds.filter((id) => categories.some((c) => c.id === id)),
    [ui.pickedIds, categories],
  );

  /* ---------- Reset page saat filter berubah ---------- */
  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.sort]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h1 className="font-playfair text-sidebar-foreground text-3xl font-bold tracking-wider">
            Kategori Produk
          </h1>
          <p className="text-sm text-sidebar-foreground">
            Atur kategori produk kopi dan merchandise Anda.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          <Button
            variant="outline"
            onClick={ui.handleExport}
            disabled={ui.isExporting}
            className="cursor-pointer"
          >
            {ui.isExporting ? (
              <Loader2 className="mr-1 size-4 animate-spin" />
            ) : (
              <Download className="mr-1 size-4" />
            )}
            {ui.isExporting ? "Mengekspor..." : "Export"}
          </Button>
          <Button
            onClick={() => {
              ui.setEditingCategory(null);
              ui.setFormOpen(true);
            }}
          >
            <PlusIcon className="mr-1 size-4" /> Add Category
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <CategoryStatCards categories={categories} isLoading={status.isLoading} />

      {/* Search Bar & Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Search category name, description..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
          {/* Filter Sort Menggunakan Opsi Kategori */}
          <FilterSelect
            value={ui.sort}
            onValueChange={ui.setSort}
            options={CATEGORY_SORT_OPTIONS}
            indicator="sort"
          />
        </div>
      </div>

       {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-3 px-4 animate-in fade-in slide-in-from-top-2">
          <span className="text-sm text-emerald-400 font-medium">
            {selectedIds.length} category dipilih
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
          Menampilkan {categories.length} category
          {selectedIds.length > 0 && ` · ${selectedIds.length} dipilih`}
        </span>
        {status.isFetching && <span>· Memuat…</span>}
      </div>

      {/* Table */}
      <CategoryTable
        categories={categories}
        isLoading={status.isLoading}
        isError={status.isError}
        error={error}
        selectedIds={selectedIds}
        onSelectOne={ui.handleSelectOne}
        onSelectAll={(checked) => ui.handleSelectAll(categories, checked)}
        onEdit={ui.handleEdit}
        onDelete={ui.handleDelete}
        onRetry={refetch}
        page={ui.page}
        totalPages={meta?.totalPages ?? 1}
        onPageChange={ui.setPage}
      />

      {/* Dialogs */}
      <CategoryFormDialog
        open={ui.formOpen}
        onOpenChange={ui.setFormOpen}
        category={ui.editingCategory}
      />
      <CategoryDeleteDialog
        category={ui.deletingCategory}
        open={ui.deleteOpen}
        onOpenChange={(open) => {
          ui.setDeleteOpen(open);
          if (!open) ui.setDeletingCategory(null);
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
