import * as React from "react";
import type { User, UserRole, UserStatus } from "@/schemas/user.schema";
import { userService } from "@/services/user.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { toast } from "sonner";

export function useUserUI() {
  const [search, setSearch] = React.useState("");
  const [role, setRole] = React.useState<UserRole | "all">("all");
  const [statusFilter, setStatusFilter] = React.useState<UserStatus | "all">(
    "all",
  );
  const [page, setPage] = React.useState(1);

  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);

  const [editingUser, setEditingUser] = React.useState<User | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [deletingUser, setDeletingUser] = React.useState<User | null>(null);

  const [isExporting, setIsExporting] = React.useState(false);

  const [isSuspendOpen, setIsSuspendOpen] = React.useState(false);
  const [suspendingUser, setSuspendingUser] = React.useState<User | null>(null);

  const handleSelectOne = React.useCallback((id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (users: User[], checked: boolean) => {
      setSelectedIds(checked ? users.map((u) => u.id) : []);
    },
    [],
  );

  const handleSuspend = React.useCallback((user: User) => {
    setSuspendingUser(user);
    setIsSuspendOpen(true);
  }, []);

  const handleBulkDeleteClick = () => {
    setIsBulkDeleteOpen(true);
  };

  const executeBulkDelete = async (refetch: () => void) => {
    try {
      setIsDeleting(true);

      await userService.deleteMany(selectedIds);

      toast.success(`${selectedIds.length} pengguna berhasil dihapus`);

      setSelectedIds([]);
      setIsBulkDeleteOpen(false);
      refetch();
    } catch (error) {
      console.error(error);
      toast.error("Gagal menghapus pengguna");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleReset = React.useCallback(() => {
    setSearch("");
    setRole("all");
    setStatusFilter("all");
    setPage(1);
  }, []);

  const handleCreate = React.useCallback(() => {
    setEditingUser(null);
    setIsFormOpen(true);
  }, []);

  const handleEdit = React.useCallback((user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  }, []);

  const handleDelete = React.useCallback((user: User) => {
    setDeletingUser(user);
    setIsDeleteOpen(true);
  }, []);

  const handleExport = async () => {
    try {
      setIsExporting(true);

      // 1. Ambil data dari API
      const blob = await userService.exportUsers();

      // 2. Download menggunakan utility helper
      const filename = `Data_Pengguna_Coffeo_${getTodayDateString()}.csv`;
      downloadBlob(blob, filename);

      toast.success("Data user berhasil diekspor");
    } catch (error) {
      console.error("Gagal export:", error);
      toast.error("Gagal mengunduh data pengguna.");
    } finally {
      setIsExporting(false);
    }
  };

  return {
    search,
    setSearch,
    role,
    setRole,
    statusFilter,
    setStatusFilter,
    page,
    setPage,

    isFormOpen,
    setIsFormOpen,
    selectedIds,
    setSelectedIds,

    isBulkDeleteOpen,
    setIsBulkDeleteOpen,
    isDeleting,
    setIsDeleting,

    editingUser,
    setEditingUser,
    isDeleteOpen,
    setIsDeleteOpen,
    deletingUser,
    setDeletingUser,

    isExporting,
    setIsExporting,

    isSuspendOpen,
    setIsSuspendOpen,
    suspendingUser,
    setSuspendingUser,

    handleSelectOne,
    handleSelectAll,
    handleSuspend,
    handleBulkDeleteClick,
    executeBulkDelete,
    handleReset,
    handleCreate,
    handleEdit,
    handleDelete,
    handleExport,
  };
}
