"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2, Plus, RefreshCw, Trash2 } from "lucide-react";
import { useUsers, useUserStats } from "@/hooks/use-users";
import { useDebounce } from "@/hooks/use-debounce";
import { UserStatCards } from "../components/users/user-stat-cards";
import { UserTable } from "../components/users/user-table";
import { UserFormDialog } from "../components/users/user-form-dialog";
import { UserDeleteDialog } from "../components/users/user-delete-dialog";
import { SearchBar } from "../components/search-bar";
import { FilterSelect } from "../components/filter-select";
import { ROLE_OPTIONS, STATUS_OPTIONS } from "@/constants/user-filter";
import type { User, UserRole, UserStatus } from "@/schemas/user.schema";
import { userService } from "@/services/user.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { toast } from "sonner";
import { BulkDeleteDialog } from "../components/users/bulk-delete-dialog";
import { UserSuspendDialog } from "../components/users/user-suspend-dialog";

export default function UsersPage() {
  const { stats, isLoading: isLoadingStats } = useUserStats();

  const [search, setSearch] = React.useState("");
  const [role, setRole] = React.useState<UserRole | "all">("all");
  const [statusFilter, setStatusFilter] = React.useState<UserStatus | "all">(
    "all",
  );
  const [page, setPage] = React.useState(1);

  const debouncedSearch = useDebounce(search, 300);

  const { users, meta, status, error, refetch } = useUsers({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    role: role === "all" ? undefined : role,
    status: statusFilter === "all" ? undefined : statusFilter,
  });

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

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, role, statusFilter]);

  const handleSelectOne = React.useCallback((id: string, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (checked: boolean) => {
      setSelectedIds(checked ? users.map((u) => u.id) : []);
    },
    [users],
  );

  const handleSuspend = React.useCallback((user: User) => {
    setSuspendingUser(user);
    setIsSuspendOpen(true);
  }, []);

  const handleBulkDeleteClick = () => {
    setIsBulkDeleteOpen(true);
  };

  const executeBulkDelete = async () => {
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
      alert("Gagal mengunduh data pengguna.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-50">
            Kelola Pengguna
          </h1>
          <p className="text-sm text-neutral-400">
            Kelola akses tim rostery, barista, admin, dan akun pelanggan
            terdaftar.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          <Button
            onClick={handleExport}
            disabled={isExporting}
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            {isExporting ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Download className="mr-2 size-4" />
            )}
            {isExporting ? "Mengekspor..." : "Export Data"}
          </Button>
          <Button
            onClick={handleCreate}
            className="cursor-pointer bg-white text-black hover:bg-neutral-200"
          >
            <Plus className="mr-2 size-4" /> Tambah Pengguna
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <UserStatCards stats={stats} isLoading={isLoadingStats} />

      {/* Floating Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-3 px-4 animate-in fade-in slide-in-from-top-2">
          <span className="text-sm text-emerald-400 font-medium">
            {selectedIds.length} pengguna dipilih
          </span>
          <div className="flex gap-2">
            <Button
              variant="destructive"
              size="sm"
              onClick={handleBulkDeleteClick}
              className="h-8 cursor-pointer"
            >
              <Trash2 className="mr-2 size-3.5" /> Hapus Terpilih
            </Button>
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Cari nama lengkap atau email pengguna..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            value={role}
            onValueChange={setRole}
            options={ROLE_OPTIONS}
            indicator="chevron"
          />
          <FilterSelect
            value={statusFilter}
            onValueChange={setStatusFilter}
            options={STATUS_OPTIONS}
            indicator="chevron"
          />
          <Button
            variant="ghost"
            onClick={handleReset}
            className="h-11 cursor-pointer px-3 text-xs text-neutral-400 hover:text-neutral-200"
          >
            <RefreshCw className="mr-2 size-3.5" /> Reset
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-sidebar-foreground">
        <span>
          Menampilkan {users.length} users
          {selectedIds.length > 0 && ` · ${selectedIds.length} dipilih`}
        </span>
        {status.isFetching && <span>· Memuat…</span>}
      </div>

      {/* Table & Pagination */}
      <UserTable
        users={users}
        meta={meta}
        isLoading={status.isLoading}
        isError={status.isError}
        error={error}
        onRetry={refetch}
        page={page}
        onPageChange={setPage}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onSuspend={handleSuspend}
        selectedIds={selectedIds}
        onSelectOne={handleSelectOne}
        onSelectAll={handleSelectAll}
      />

      <UserSuspendDialog
        open={isSuspendOpen}
        onOpenChange={setIsSuspendOpen}
        user={suspendingUser}
      />

      {/* Dialogs */}
      <UserFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        user={editingUser}
      />
      <UserDeleteDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        user={deletingUser}
      />

      <BulkDeleteDialog
        open={isBulkDeleteOpen}
        onOpenChange={setIsBulkDeleteOpen}
        count={selectedIds.length}
        onConfirm={executeBulkDelete}
        isPending={isDeleting}
      />
    </div>
  );
}
