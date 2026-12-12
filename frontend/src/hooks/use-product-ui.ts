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
  /* ---------- Filter State ---------- */
  const [search, setSearch] = React.useState("");
  const [profile, setProfile] = React.useState<RoastProfile>("semua-sangrai");
  const [sort, setSort] = React.useState<ProductSort>("terbaru");
  const [view, setView] = React.useState<ViewMode>("grid");
  const [page, setPage] = React.useState(1);

  /* ---------- Export State ---------- */
  const [isExporting, setIsExporting] = React.useState(false);

  /* ---------- Selection State ---------- */
  const [pickedIds, setPickedIds] = React.useState<number[]>([]);

  /* ---------- Dialog State ---------- */
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingProduct, setEditingProduct] = React.useState<Product | null>(null);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deletingProduct, setDeletingProduct] = React.useState<Product | null>(null);

  /* ---------- Handlers: Selection ---------- */
  const handleSelectOne = React.useCallback((id: number, checked: boolean) => {
    setPickedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id)
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (products: Product[], checked: boolean) => {
      setPickedIds(checked ? products.map((p) => p.id) : []);
    },
    []
  );

  /* ---------- Handlers: Dialogs ---------- */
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

  /* ---------- Handler: Export CSV ---------- */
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
    // State Filter
    search, setSearch,
    profile, setProfile,
    sort, setSort,
    view, setView,
    page, setPage,
    
    // State Export
    isExporting,
    
    // State Selection
    pickedIds, setPickedIds,
    
    // State Dialog
    formOpen, setFormOpen,
    editingProduct, setEditingProduct,
    deleteOpen, setDeleteOpen,
    deletingProduct, setDeletingProduct,

    // Handlers
    handleSelectOne,
    handleSelectAll,
    handleCreate,
    handleEdit,
    handleDelete,
    handleExport,
  };
}