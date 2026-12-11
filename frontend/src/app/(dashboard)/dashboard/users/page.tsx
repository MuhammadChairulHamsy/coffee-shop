"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Download,
  Plus,
  Users,
  ShieldCheck,
  Clock,
  RefreshCw,
} from "lucide-react";
import { UserRow } from "../components/users/user-row";
import { useUsers, useUserStats } from "@/hooks/use-users";
import { useDebounce } from "@/hooks/use-debounce";
import { SearchBar } from "../components/search-bar";
import { FilterSelect } from "../components/filter-select";
import { ROLE_OPTIONS, STATUS_OPTIONS } from "@/constants/user-filter";
import type { User, UserRole, UserStatus } from "@/schemas/user.schema";
import { UserStatCard } from "../components/users/user-stat-card";
import { UserFormDialog } from "../components/users/user-form-dialog";
import { UserDeleteDialog } from "../components/users/user-delete-dialog";

export default function UsersPage() {
  const { stats, isLoading: isLoadingStats } = useUserStats();

  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<User | null>(null);

  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [deletingUser, setDeletingUser] = React.useState<User | null>(null);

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

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, role, statusFilter]);

  const handleReset = () => {
    setSearch("");
    setRole("all");
    setStatusFilter("all");
    setPage(1);
  };

  const handleCreate = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleDelete = (user: User) => {
    setDeletingUser(user);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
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
            variant="outline"
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            <Download className="mr-2 size-4" /> Export Data
          </Button>
          <Button
            onClick={handleCreate}
            className="cursor-pointer bg-white text-black hover:bg-neutral-200"
          >
            <Plus className="mr-2 size-4" /> Tambah Pengguna
          </Button>
        </div>
      </div>

      {/* Stat Cards Top */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <UserStatCard
          title="Total Pengguna"
          value={stats?.totalUsers.toLocaleString("id-ID") ?? "-"}
          sub="Seluruh akun terdaftar"
          icon={<Users className="size-4" />}
          isLoading={isLoadingStats}
        />
        <UserStatCard
          title="Tim Internal / Staff"
          value={stats?.internalStaff.toLocaleString("id-ID") ?? "-"}
          sub="Admin, Staff, Roaster"
          icon={<ShieldCheck className="size-4" />}
          subColor="text-neutral-500"
          isLoading={isLoadingStats}
        />
        <UserStatCard
          title="Pelanggan Aktif"
          value={stats?.activeUsers.toLocaleString("id-ID") ?? "-"}
          sub="Status akun aktif"
          icon={<Users className="size-4" />}
          subColor="text-emerald-500"
          isLoading={isLoadingStats}
        />
        <UserStatCard
          title="Menunggu Verifikasi"
          value={stats?.pendingVerification.toLocaleString("id-ID") ?? "-"}
          sub="Perlu tinjauan admin"
          icon={<Clock className="size-4" />}
          subColor="text-rose-500"
          isLoading={isLoadingStats}
        />
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {/* SearchBar */}
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Cari nama lengkap atau email pengguna..."
          />
        </div>

        {/* Filter Select & Reset */}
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

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#0A0A0A]">
        <Table className="w-full table-fixed">
          <TableHeader>
            <TableRow className="border-neutral-800 hover:bg-transparent">
              <TableHead className="w-12 px-4 py-4">
                <input
                  type="checkbox"
                  className="size-3.5 rounded border-neutral-700 bg-neutral-900"
                />
              </TableHead>
              <TableHead className="w-[30%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Pengguna
              </TableHead>
              <TableHead className="w-[20%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Role
              </TableHead>
              <TableHead className="w-[15%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Status
              </TableHead>
              <TableHead className="w-[20%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Terakhir Aktif
              </TableHead>
              <TableHead className="w-[15%] px-4 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                Aksi
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {status.isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-32 text-center text-neutral-500"
                >
                  Memuat data pengguna...
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-32 text-center text-neutral-500"
                >
                  Tidak ada pengguna yang ditemukan.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            )}
          </TableBody>
        </Table>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between border-t border-neutral-800 p-4">
          <span className="text-xs text-neutral-500">
            Menampilkan {users.length} dari {meta?.total ?? 0} pengguna
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="h-8 px-3 text-xs text-neutral-500 hover:text-neutral-300"
            >
              Sebelumnya
            </Button>
            <Button
              variant="default"
              size="icon"
              className="size-8 bg-white text-black hover:bg-neutral-200"
            >
              {page}
            </Button>
            <span className="px-2 text-neutral-600">...</span>
            <Button
              variant="ghost"
              size="sm"
              disabled={page >= (meta?.totalPages ?? 1)}
              onClick={() => setPage(page + 1)}
              className="h-8 px-3 text-xs text-neutral-300 hover:text-white"
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      </div>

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
