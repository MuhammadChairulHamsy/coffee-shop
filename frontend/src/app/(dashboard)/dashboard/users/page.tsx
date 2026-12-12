"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2, Plus, RefreshCw } from "lucide-react";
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

export default function UsersPage() {
  const { stats, isLoading: isLoadingStats } = useUserStats();

  const [search, setSearch] = React.useState("");
  const [role, setRole] = React.useState<UserRole | "all">("all");
  const [statusFilter, setStatusFilter] = React.useState<UserStatus | "all">(
    "all",
  );
  const [page, setPage] = React.useState(1);

  const debouncedSearch = useDebounce(search, 300);

  const { users, meta, status, refetch } = useUsers({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    role: role === "all" ? undefined : role,
    status: statusFilter === "all" ? undefined : statusFilter,
  });

  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<User | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [deletingUser, setDeletingUser] = React.useState<User | null>(null);

  const [isExporting, setIsExporting] = React.useState(false);

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, role, statusFilter]);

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

      // 1. Panggil API untuk dapatkan file CSV
      const blob = await userService.exportUsers();

      // 2. Buat URL object dari blob
      const url = window.URL.createObjectURL(blob);

      // 3. Buat elemen <a> virtual untuk trigger download
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `Data_Pengguna_Coffeo_${new Date().toISOString().split("T")[0]}.csv`,
      );
      document.body.appendChild(link);
      link.click();

      // 4. Bersihkan URL dan elemen
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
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

      {/* Table & Pagination */}
      <UserTable
        users={users}
        meta={meta}
        isLoading={status.isLoading}
        page={page}
        onPageChange={setPage}
        onEdit={handleEdit}
        onDelete={handleDelete}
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
    </div>
  );
}
