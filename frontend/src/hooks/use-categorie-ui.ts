import * as React from "react";
import { CategorySort, CategoryStats } from "@/schemas/category.schema";
import { categoryService } from "@/services/category.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { toast } from "sonner";

export function useCategorieUI() {
  /* ---------- Filter State ---------- */
  const [search, setSearch] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [sort, setSort] = React.useState<CategorySort>("all");

  /* ---------- Export State ---------- */
  const [isExporting, setIsExporting] = React.useState(false);

  /* ---------- Selection State ---------- */
  const [pickedIds, setPickedIds] = React.useState<number[]>([]);

  /* ---------- Dialog State ---------- */
  const [formOpen, setFormOpen] = React.useState(false);
  const [editingCategory, setEditingCategory] =
    React.useState<CategoryStats | null>(null);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [deletingCategory, setDeletingCategory] =
    React.useState<CategoryStats | null>(null);

  /* ---------- Handlers ---------- */
  const handleSelectOne = React.useCallback((id: number, checked: boolean) => {
    setPickedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (categories: CategoryStats[], checked: boolean) => {
      setPickedIds(checked ? categories.map((c) => c.id) : []);
    }, []
  );

  const handleEdit = React.useCallback((category: CategoryStats) => {
    setEditingCategory(category);
    setFormOpen(true);
  }, []);

  const handleDelete = React.useCallback((category: CategoryStats) => {
    setDeletingCategory(category);
    setDeleteOpen(true);
  }, []);

  const handleExport = async () => {
    try {
      setIsExporting(true);

      const blob = await categoryService.exportCategories();

      const filename = `Data_Kategori_Coffeo_${getTodayDateString()}.csv`;
      downloadBlob(blob, filename);

      toast.success("Data kategori berhasil diekspor");
    } catch (error) {
      console.error("Gagal export:", error);
      toast.error("Gagal mengunduh data kategori");
    } finally {
      setIsExporting(false);
    }
  };

  return {
    // State Filter
    search,
    setSearch,
    page,
    setPage,
    sort,
    setSort,

    // State Export
    isExporting,

    // State Selection
    pickedIds,
    setPickedIds,

    formOpen,
    setFormOpen,
    editingCategory,
    setEditingCategory,
    deleteOpen,
    setDeleteOpen,
    deletingCategory,
    setDeletingCategory,

    // Handlers
    handleSelectOne,
    handleSelectAll,
    handleEdit,
    handleDelete,
    handleExport,
  };
}
