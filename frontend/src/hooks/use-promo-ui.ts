"use client";

import * as React from "react";
import type { Promo, PromoStatus } from "@/schemas/promo.schema";
import type { PromoTypeFilter } from "@/constants/promo-filters";
import { promoService } from "@/services/promo.service";
import { toast } from "sonner";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { ViewMode } from "@/types/ui";

export function usePromoUI() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<PromoStatus | "all">(
    "all",
  );
  const [view, setView] = React.useState<ViewMode>("list");
  const [typeFilter, setTypeFilter] = React.useState<PromoTypeFilter>("all");
  const [page, setPage] = React.useState(1);
  const [selectedIds, setSelectedIds] = React.useState<number[]>([]);

  // Dialog & Export state (jika nanti ada CRUD)
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingPromo, setEditingPromo] = React.useState<Promo | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [deletingPromo, setDeletingPromo] = React.useState<Promo | null>(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [isExporting, setIsExporting] = React.useState(false);

  // Handlers Selection
  const handleSelectOne = React.useCallback((id: number, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (promos: Promo[], checked: boolean) => {
      setSelectedIds(checked ? promos.map((p) => p.id) : []);
    },
    [],
  );

  const handleExport = async () => {
    try {
      setIsExporting(true);

      // 1. Ambil data dari API
      const blob = await promoService.exportPromos();

      // 2. Download menggunakan utility helper
      const filename = `Data_Promo_Coffesy_${getTodayDateString()}.csv`;
      downloadBlob(blob, filename);

      toast.success("Data Promo berhasil diekspor");
    } catch (error) {
      console.error("Gagal export:", error);
      toast.error("Gagal mengunduh data promo.");
    } finally {
      setIsExporting(false);
    }
  };

  const executeBulkDelete = async (refetch: () => void) => {
    try {
      setIsDeleting(true);

      await promoService.deleteMany(selectedIds);

      toast.success(`${selectedIds.length} promo berhasil dihapus`);

      setSelectedIds([]);
      setIsBulkDeleteOpen(false);
      refetch();
    } catch (error) {
      console.error(error);
      toast.error("Gagal menghapus promo");
    } finally {
      setIsDeleting(false);
    }
  };

  // ✅ Handler Reset (sama persis dengan Users)
  const handleReset = React.useCallback(() => {
    setSearch("");
    setStatusFilter("all");
    setTypeFilter("all");
    setPage(1);
  }, []);

  // Handlers Dialog
  const handleCreate = React.useCallback(() => {
    setEditingPromo(null);
    setIsFormOpen(true);
  }, []);

  const handleEdit = React.useCallback((promo: Promo) => {
    setEditingPromo(promo);
    setIsFormOpen(true);
  }, []);

  const handleDelete = React.useCallback((promo: Promo) => {
    setDeletingPromo(promo);
    setIsDeleteOpen(true);
  }, []);

  const handleBulkDeleteClick = React.useCallback(() => {
    setIsBulkDeleteOpen(true);
  }, []);

  return {
    // Filter State
    search,
    setSearch,
    view,
    setView,
    statusFilter,
    setStatusFilter,
    typeFilter,
    setTypeFilter,
    page,
    setPage,
    selectedIds,
    // Dialog State
    isFormOpen,
    setIsFormOpen,
    editingPromo,
    setEditingPromo,
    isDeleteOpen,
    setIsDeleteOpen,
    deletingPromo,
    isBulkDeleteOpen,
    setIsBulkDeleteOpen,
    isDeleting,
    isExporting,
    // Handlers
    handleSelectOne,
    handleSelectAll,
    handleExport,
    executeBulkDelete,
    handleReset,
    handleCreate,
    handleEdit,
    handleDelete,
    handleBulkDeleteClick,
  };
}
