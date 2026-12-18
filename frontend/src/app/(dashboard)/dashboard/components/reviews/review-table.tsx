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
import { ReviewRow } from "./review-row";
import { DataPagination } from "@/components/data-pagination";
import type { ReviewTableProps } from "@/types/review";

export function ReviewTable({
  reviews,
  meta,
  isLoading,
  isError,
  error,
  page,
  onPageChange,
  onDelete,
  selectedIds = [],
  onSelectOne,
  onSelectAll,
}: ReviewTableProps) {
  const allSelected = reviews.length > 0 && selectedIds.length === reviews.length;
  const someSelected = selectedIds.length > 0 && !allSelected;

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#0A0A0A]">
      <Table className="w-full">
        <TableHeader>
          <TableRow className="border-neutral-800 hover:bg-transparent">
            <TableHead className="w-12 px-4 py-4">
              <Checkbox
                checked={allSelected}
                indeterminate={someSelected}
                onCheckedChange={(checked) => onSelectAll?.(Boolean(checked))}
                disabled={reviews.length === 0}
                aria-label="Pilih semua ulasan"
                className="border-neutral-700"
              />
            </TableHead>
            <TableHead className="w-[22%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Pelanggan
            </TableHead>
            <TableHead className="w-[22%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Produk Kopi
            </TableHead>
            <TableHead className="w-[10%] px-4 py-4 text-center text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Rating
            </TableHead>
            <TableHead className="w-[20%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Ulasan
            </TableHead>
            <TableHead className="w-[12%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Tanggal
            </TableHead>
            <TableHead className="w-[10%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Status
            </TableHead>
            <TableHead className="w-[4%] px-4 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center text-neutral-500">
                Memuat ulasan...
              </TableCell>
            </TableRow>
          ) : isError ? (
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center text-rose-400">
                Gagal memuat data: {error?.message}
              </TableCell>
            </TableRow>
          ) : reviews.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center text-neutral-500">
                Tidak ada ulasan ditemukan.
              </TableCell>
            </TableRow>
          ) : (
            reviews.map((review) => (
              <ReviewRow
                key={review.id}
                review={review}
                isSelected={selectedIds.includes(review.id)}
                onSelectOne={onSelectOne}
                onDelete={onDelete}
              />
            ))
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between border-t border-neutral-800 p-4">
        <span className="text-xs text-neutral-500">
          Menampilkan {reviews.length} dari {meta?.total ?? 0} ulasan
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