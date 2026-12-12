"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserRow } from "./user-row";
import { DataPagination } from "@/components/data-pagination";
import type { UserTableProps } from "@/types/user";
import { Checkbox } from "@/components/ui/checkbox";
import { UserTableSkeleton } from "./user-table-skeleton";
import { UserErrorState } from "./user-error-state";
import { UserEmptyState } from "./user-empty-state";

export function UserTable({
  users,
  meta,
  isLoading,
  isError = false,
  error = null,
  page,
  onPageChange,
  onEdit,
  onDelete,
  onSuspend,
  selectedIds,
  onSelectOne,
  onSelectAll,
  onRetry,
}: UserTableProps) {
  const allSelected = users.length > 0 && selectedIds.length === users.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#0A0A0A]">
      <Table className="w-full table-fixed">
        <TableHeader>
          <TableRow className="border-neutral-800 hover:bg-transparent">
            <TableHead className="w-12 px-4 py-4">
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onCheckedChange={(checked) => onSelectAll(Boolean(checked))}
                disabled={users.length === 0}
                aria-label="Pilih semua pengguna"
                className="border-neutral-700"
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
          {isLoading && <UserTableSkeleton />}

          {!isLoading && isError && error && (
            <UserErrorState error={error} onRetry={onRetry} />
          )}

          {!isLoading && !isError && users.length === 0 && <UserEmptyState />}

          {!isLoading &&
            !isError &&
            users.map((user) => (
              <UserRow
                key={user.id}
                user={user}
                onEdit={onEdit}
                onDelete={onDelete}
                onSuspend={onSuspend}
                isSelected={selectedIds.includes(user.id)}
                onSelectOne={onSelectOne}
              />
            ))}
        </TableBody>
      </Table>

      {/* Pagination Footer */}
      <div className="flex flex-col gap-3 border-t border-neutral-800 p-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-neutral-500">
          Menampilkan {users.length} dari {meta?.total ?? 0} pengguna
        </span>
        <DataPagination
          currentPage={page}
          totalPages={meta?.totalPages ?? 1}
          onPageChange={onPageChange}
          className="mx-0 w-auto"
        />
      </div>
    </div>
  );
}
