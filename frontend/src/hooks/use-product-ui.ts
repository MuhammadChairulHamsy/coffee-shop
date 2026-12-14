"use client";

import * as React from "react";
import { toast } from "sonner";
import type {
  Product,
  ProductSort,
  RoastProfile,
} from "@/schemas/product.schema";
import type { ViewMode } from "@/types/ui";
import { productService } from "@/services/product.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";

export function useProductUI() {
  const [search, setSearch] = React.useState("");
  const [profile, setProfile] = React.useState<RoastProfile>("semua-sangrai");
  const [sort, setSort] = React.useState<ProductSort>("terbaru");
  const [view, setView] = React.useState<ViewMode>("grid");
  const [page, setPage] = React.useState(1);

  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const [isExporting, setIsExporting] = React.useState(false);

  const [pickedIds, setPickedIds] = React.useState<number[]>([]);

  const [formOpen, setFormOpen] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(
    null,
  );
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deletingProduct, setDeletingProduct] = React.useState<Product | null>(
    null,
  );

  const handleSelectOne = React.useCallback((id: number, checked: boolean) => {
    setPickedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (products: Product[], checked: boolean) => {
      setPickedIds(checked ? products.map((p) => p.id) : []);
    },
    [],
  );

  const handleBulkDeleteClick = () => {
    setIsBulkDeleteOpen(true);
  };

  const executeBulkDelete = async (refetch: () => void) => {
    try {
      setIsDeleting(true);

      await productService.deleteMany(pickedIds);

      toast.success(`${pickedIds.length} product  berhasil dihapus`);

      setPickedIds([]);
      setIsBulkDeleteOpen(false);
      refetch();
    } catch (error) {
      console.error(error);
      toast.error("Gagal menghapus product");
    } finally {
      setIsDeleting(false);
    }
  };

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

  return {
    search,
    setSearch,
    profile,
    setProfile,
    sort,
    setSort,
    view,
    setView,
    page,
    setPage,

    isExporting,

    pickedIds,
    setPickedIds,

    formOpen,
    setFormOpen,
    editingProduct,
    setEditingProduct,
    deleteOpen,
    setDeleteOpen,
    deletingProduct,
    setDeletingProduct,

    isBulkDeleteOpen,
    setIsBulkDeleteOpen,
    isDeleting,

    handleSelectOne,
    handleSelectAll,
    handleCreate,
    handleEdit,
    handleDelete,
    handleExport,
    handleBulkDeleteClick,
    executeBulkDelete,
  };
}
