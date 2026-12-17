"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle } from "lucide-react";
import { PromoRow } from "./promo-row";
import { DataPagination } from "@/components/data-pagination";
import { PromoTableProps } from "@/types/promos";
import { Button } from "@/components/ui/button";

export function PromoTable({
  promos,
  meta,
  isLoading,
  isError = false,
  error = null,
  page,
  onPageChange,
  onEdit,
  onDelete,
  selectedIds = [],
  onSelectOne,
  onSelectAll,
  onRetry,
}: PromoTableProps) {
  const allSelected = promos.length > 0 && selectedIds.length === promos.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  return (
    <div className="rounded-xl border border-neutral-800 bg-[#0A0A0A] overflow-hidden">
      <Table className="w-full table-fixed">
        <TableHeader>
          <TableRow className="border-neutral-800 hover:bg-transparent">
            <TableHead className="w-10 px-4 py-4">
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onCheckedChange={(checked) => onSelectAll?.(Boolean(checked))}
                disabled={promos.length === 0 || isError}
                aria-label="Pilih semua promo"
                className="border-neutral-700"
              />
            </TableHead>
            <TableHead className="px-4 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Kode & Nama Promo
            </TableHead>
            <TableHead className="px-4 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Tipe Diskon
            </TableHead>
            <TableHead className="px-4 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Nilai Potongan
            </TableHead>
            <TableHead className="px-4 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Penggunaan
            </TableHead>
            <TableHead className="px-4 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Masa Berlaku
            </TableHead>
            <TableHead className="px-4 py-4 text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Status
            </TableHead>
            <TableHead className="px-4 py-4 text-right text-[10px] font-medium uppercase tracking-wider text-neutral-500">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody className="divide-y divide-neutral-800/60">
          {/* 1. Loading */}
          {isLoading && (
            <TableRow>
              <TableCell
                colSpan={8}
                className="py-10 text-center text-neutral-500"
              >
                Memuat data promo...
              </TableCell>
            </TableRow>
          )}

          {/* 2. Error */}
          {!isLoading && isError && (
            <TableRow>
              <TableCell colSpan={8} className="py-10 text-center">
                <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
                  <AlertCircle className="size-5 text-rose-400" />
                  <p className="text-sm font-medium text-rose-400">
                    Gagal memuat data promo
                  </p>
                  <p className="text-xs text-neutral-500">
                    {error?.message || "Terjadi kesalahan"}
                  </p>
                  {onRetry && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onRetry}
                      className="mt-2"
                    >
                      Coba lagi
                    </Button>
                  )}
                </div>
              </TableCell>
            </TableRow>
          )}

          {/* 3. Empty */}
          {!isLoading && !isError && promos.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={8}
                className="py-10 text-center text-neutral-500"
              >
                Tidak ada promo ditemukan.
              </TableCell>
            </TableRow>
          )}

          {/* 4. Data */}
          {!isLoading &&
            !isError &&
            promos.map((promo) => (
              <PromoRow
                key={promo.id}
                promo={promo}
                onEdit={onEdit}
                onDelete={onDelete}
                isSelected={selectedIds.includes(promo.id)}
                onSelectOne={onSelectOne}
              />
            ))}
        </TableBody>
      </Table>

      {/* Pagination Footer */}
      <div className="flex flex-col gap-3 border-t border-neutral-800 p-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-neutral-500">
          {/* ✅ Perbaiki teks dan gunakan meta.total jika ada */}
          Menampilkan {promos.length} dari {meta?.total ?? 0} promo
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
