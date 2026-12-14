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
import { BulkDeleteDialog } from "../components/users/bulk-delete-dialog";
import { UserSuspendDialog } from "../components/users/user-suspend-dialog";
import { useUserUI } from "@/hooks/use-user-ui";

export default function UsersPage() {
  const { stats, isLoading: isLoadingStats } = useUserStats();
  const ui = useUserUI();

  const debouncedSearch = useDebounce(ui.search, 300);

  const { users, meta, status, error, refetch } = useUsers({
    page: ui.page,
    limit: 10,
    search: debouncedSearch || undefined,
    role: ui.role === "all" ? undefined : ui.role,
    status: ui.statusFilter === "all" ? undefined : ui.statusFilter,
  });

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.role, ui.statusFilter]);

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
            onClick={ui.handleCreate}
            className="cursor-pointer bg-white text-black hover:bg-neutral-200"
          >
            <Plus className="mr-2 size-4" /> Tambah Pengguna
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <UserStatCards stats={stats} isLoading={isLoadingStats} />

      {/* Floating Bulk Action Bar */}
      {ui.selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-3 px-4 animate-in fade-in slide-in-from-top-2">
          <span className="text-sm text-emerald-400 font-medium">
            {ui.selectedIds.length} pengguna dipilih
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

      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Cari nama lengkap atau email pengguna..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            value={ui.role}
            onValueChange={ui.setRole}
            options={ROLE_OPTIONS}
            indicator="chevron"
          />
          <FilterSelect
            value={ui.statusFilter}
            onValueChange={ui.setStatusFilter}
            options={STATUS_OPTIONS}
            indicator="chevron"
          />
          <Button
            variant="ghost"
            onClick={ui.handleReset}
            className="h-11 cursor-pointer px-3 text-xs text-neutral-400 hover:text-neutral-200"
          >
            <RefreshCw className="mr-2 size-3.5" /> Reset
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-sidebar-foreground">
        <span>
          Menampilkan {users.length} users
          {ui.selectedIds.length > 0 && ` · ${ui.selectedIds.length} dipilih`}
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
        page={ui.page}
        onPageChange={ui.setPage}
        onEdit={ui.handleEdit}
        onDelete={ui.handleDelete}
        onSuspend={ui.handleSuspend}
        selectedIds={ui.selectedIds}
        onSelectOne={ui.handleSelectOne}
        onSelectAll={(checked) => ui.handleSelectAll(users, checked)}
      />

      <UserSuspendDialog
        open={ui.isSuspendOpen}
        onOpenChange={ui.setIsSuspendOpen}
        user={ui.suspendingUser}
      />

      {/* Dialogs */}
      <UserFormDialog
        open={ui.isFormOpen}
        onOpenChange={ui.setIsFormOpen}
        user={ui.editingUser}
      />
      <UserDeleteDialog
        open={ui.isDeleteOpen}
        onOpenChange={ui.setIsDeleteOpen}
        user={ui.deletingUser}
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
