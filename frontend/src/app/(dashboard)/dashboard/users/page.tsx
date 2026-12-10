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
  Search,
  Download,
  Plus,
  Users,
  ShieldCheck,
  Clock,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DUMMY_USERS } from "@/constants/users-data";
import { UserRow } from "../components/users/user-row";
import { useUsers } from "@/hooks/use-users";
import { useDebounce } from "@/hooks/use-debounce";

/* ---------- KOMPONEN STAT CARD ---------- */
function StatCard({
  title,
  value,
  sub,
  icon,
  subColor = "text-emerald-500",
}: any) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#0A0A0A] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          {title}
        </span>
        <div className="rounded-full bg-neutral-900 p-2 text-neutral-400">
          {icon}
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-white">{value}</h3>
        <p className={cn("mt-1 text-[11px] font-medium", subColor)}>{sub}</p>
      </div>
    </div>
  );
}

/* ---------- HALAMAN UTAMA ---------- */
export default function UsersPage() {
  const [search, setSearch] = React.useState("");
  const [page, setPage] = React.useState(1);
  const debouncedSearch = useDebounce(search, 300);

  const { users, meta, status, refetch } = useUsers({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
  });

  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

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
          <Button className="cursor-pointer bg-white text-black hover:bg-neutral-200">
            <Plus className="mr-2 size-4" /> Tambah Pengguna
          </Button>
        </div>
      </div>

      {/* Stat Cards Top */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Pengguna"
          value="1,248"
          sub="+12% dari bulan lalu"
          icon={<Users className="size-4" />}
        />
        <StatCard
          title="Tim Internal / Staff"
          value="18"
          sub="Roaster, Barista & Admin"
          icon={<ShieldCheck className="size-4" />}
          subColor="text-neutral-500"
        />
        <StatCard
          title="Pelanggan Aktif"
          value="1,210"
          sub="96.9% tingkat aktivasi"
          icon={<Users className="size-4" />}
          subColor="text-emerald-500"
        />
        <StatCard
          title="Menunggu Verifikasi"
          value="20"
          sub="Perlu tinjauan admin"
          icon={<Clock className="size-4" />}
          subColor="text-rose-500"
        />
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama lengkap atau email pengguna..."
            className="h-10 w-full rounded-lg border border-neutral-800 bg-[#0A0A0A] pl-9 pr-4 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none focus:ring-1 focus:ring-neutral-600"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select className="h-10 rounded-lg border border-neutral-800 bg-[#0A0A0A] px-3 text-xs text-neutral-300 focus:outline-none">
            <option>Semua Role</option>
            <option>Super Admin</option>
            <option>Roaster</option>
            <option>Barista</option>
            <option>Customer</option>
          </select>
          <select className="h-10 rounded-lg border border-neutral-800 bg-[#0A0A0A] px-3 text-xs text-neutral-300 focus:outline-none">
            <option>Semua Status</option>
            <option>Aktif</option>
            <option>Pending</option>
            <option>Nonaktif</option>
          </select>
          <Button
            variant="ghost"
            className="h-10 cursor-pointer px-3 text-xs text-neutral-400 hover:text-neutral-200"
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
              users.map((user) => <UserRow key={user.id} user={user} />)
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
    </div>
  );
}
