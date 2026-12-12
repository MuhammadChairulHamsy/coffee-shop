"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2, PlusIcon } from "lucide-react";
import { SearchBar } from "@//app/(dashboard)/dashboard/components/search-bar";
import { FilterSelect } from "@/app/(dashboard)/dashboard/components/filter-select";
import { ViewToggle } from "@/app/(dashboard)/dashboard/components/view-toggle";
import ProductTable from "@/app/(dashboard)/dashboard/components/product/product-table";
import { ProductFormDialog } from "@/app/(dashboard)/dashboard/components/product/product-form-dialog";
import { ProductDeleteDialog } from "@/app/(dashboard)/dashboard/components/product/product-delete-dialog";
import { useProducts } from "@/hooks/use-products";
import { useDebounce } from "@/hooks/use-debounce";
import {
  PAGE_SIZE,
  PROFILE_OPTIONS,
  SORT_OPTIONS,
} from "@/constants/product-filters";
import type {
  Product,
  ProductSort,
  RoastProfile,
} from "@/schemas/product.schema";
import { ViewMode } from "@/types/ui";
import { ProductGrid } from "../components/product/product-grid";
import { productService } from "@/services/product.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { toast } from "sonner";

export default function ProductsPage() {
  /* ---------- Filter State ---------- */
  const [search, setSearch] = React.useState("");
  const [profile, setProfile] = React.useState<RoastProfile>("semua-sangrai");
  const [sort, setSort] = React.useState<ProductSort>("terbaru");
  const [view, setView] = React.useState<ViewMode>("grid");
  const [page, setPage] = React.useState(1);

  const [isExporting, setIsExporting] = React.useState(false);

  /* ---------- Selection State ---------- */
  const [pickedIds, setPickedIds] = React.useState<number[]>([]);

  /* ---------- Dialog State ---------- */
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(
    null,
  );
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deletingProduct, setDeletingProduct] = React.useState<Product | null>(
    null,
  );

  const debouncedSearch = useDebounce(search, 300);

  /* ---------- Data Fetching ---------- */
  const { products, meta, status, error, refetch } = useProducts({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    sort,
    profile,
  });

  /* ---------- Derived Selection ---------- */
  const selectedIds = React.useMemo(
    () => pickedIds.filter((id) => products.some((p) => p.id === id)),
    [pickedIds, products],
  );

  /* ---------- Reset page saat filter berubah ---------- */
  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sort, profile]);

  /* ---------- Handlers ---------- */
  const handleSelectOne = React.useCallback((id: number, checked: boolean) => {
    setPickedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (checked: boolean) => {
      setPickedIds(checked ? products.map((p) => p.id) : []);
    },
    [products],
  );

  const handleCreate = React.useCallback(() => {
    setEditingProduct(null);
    setFormOpen(true);
  }, []);

  const handleEdit = React.useCallback((product: Product) => {
    setEditingProduct(product);
    setFormOpen(true);
  }, []);

  const handleDelete = React.useCallback((product: Product) => {
    setDeletingProduct(product);
    setDeleteOpen(true);
  }, []);

  const handleExport = async () => {
    try {
      setIsExporting(true);

      const blob = await productService.exportProducts();
      const filename = `Data_Produk_Coffeo_${getTodayDateString()}.csv`;

      downloadBlob(blob, filename);
      toast.success("Data produk berhasil diekspor");
    } catch (error) {
      console.error("Gagal export:", error);
      toast.error("Gagal mengunduh data produk");
    } finally {
      setIsExporting(false);
    }
  };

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
            onClick={handleExport}
            disabled={isExporting}
            className="cursor-pointer"
          >
            {isExporting ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Download className="mr-2 size-4" />
            )}
            {isExporting ? "Mengekspor..." : "Export Data"}
          </Button>
          <Button onClick={handleCreate}>
            <PlusIcon className="mr-1 size-4" /> New Product
          </Button>
        </div>
      </div>
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-md flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search product..."
          />
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:ml-auto">
          <FilterSelect<RoastProfile>
            value={profile}
            onValueChange={setProfile}
            options={PROFILE_OPTIONS}
            indicator="chevron"
          />
          <FilterSelect<ProductSort>
            value={sort}
            onValueChange={setSort}
            options={SORT_OPTIONS}
            indicator="sort"
          />
          <ViewToggle value={view} onChange={setView} />
        </div>
      </div>
      {/* Info count */}
      <div className="flex items-center gap-2 text-xs text-sidebar-foreground">
        <span>
          Menampilkan {meta?.total ?? 0} produk
          {selectedIds.length > 0 && ` · ${selectedIds.length} dipilih`}
        </span>
        {status.isFetching && <span>· Memuat…</span>}
      </div>
      {view === "list" ? (
        <ProductTable
          products={products}
          isLoading={status.isLoading}
          isError={status.isError}
          error={error}
          selectedIds={selectedIds}
          onSelectOne={handleSelectOne}
          onSelectAll={handleSelectAll}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onRetry={refetch}
          page={page}
          totalPages={meta?.totalPages ?? 1}
          onPageChange={setPage}
        />
      ) : (
        <ProductGrid
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {/* Dialogs */}
      <ProductFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        product={editingProduct}
      />
      <ProductDeleteDialog
        product={deletingProduct}
        open={deleteOpen}
        onOpenChange={(open) => {
          setDeleteOpen(open);
          if (!open) setDeletingProduct(null);
        }}
      />
    </div>
  );
}
