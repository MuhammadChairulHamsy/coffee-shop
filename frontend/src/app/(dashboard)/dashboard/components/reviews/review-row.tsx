"use client";

import { TableCell, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/schemas/review.schema";

type ReviewRowProps = {
  review: Review;
  isSelected?: boolean;
  onSelectOne?: (id: number, checked: boolean) => void;
  onReply?: (review: Review) => void;
  onDetail?: (review: Review) => void;
};

export function ReviewRow({
  review,
  isSelected,
  onSelectOne,
  onReply,
  onDetail,
}: ReviewRowProps) {
  const initials = review.customerName
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <TableRow className="border-neutral-800 hover:bg-white/5">
      <TableCell className="px-4 py-4">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) =>
            onSelectOne?.(review.id, Boolean(checked))
          }
          className="border-neutral-700"
        />
      </TableCell>

      {/* Pelanggan: Avatar + Nama + Lokasi */}
      <TableCell className="px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-bold text-neutral-300">
            {initials}
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-neutral-50">
              {review.customerName}
            </span>
            <span className="text-xs text-neutral-500">
              {review.customerLocation ?? "-"}
            </span>
          </div>
        </div>
      </TableCell>

      {/* Produk Kopi: Nama + Varian + Berat */}
      <TableCell className="px-4 py-4">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-neutral-100">
            {review.productName}
          </span>
          <span className="text-xs text-neutral-500">
            {review.productVariant} • {review.productWeight}
          </span>
        </div>
      </TableCell>

      {/* Rating: Bintang kuning + angka */}
      <TableCell className="px-4 py-4">
        <div className="flex items-center gap-1">
          <Star className="size-4 fill-amber-400 text-amber-400" />
          <span className="text-sm font-semibold text-neutral-50">
            {review.rating.toFixed(1)}
          </span>
        </div>
      </TableCell>

      {/* Ulasan */}
      <TableCell className="px-4 py-4 max-w-xs">
        <p className="line-clamp-2 text-xs text-neutral-400">
          {review.comment}
        </p>
      </TableCell>

      {/* Tanggal */}
      <TableCell className="px-4 py-4 text-xs text-neutral-400 whitespace-nowrap">
        {new Date(review.createdAt).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </TableCell>

      {/* Status */}
      <TableCell className="px-4 py-4">
        <span
          className={cn(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
            review.status === "published"
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
              : "border-neutral-700 bg-neutral-800 text-neutral-400",
          )}
        >
          {review.status === "published" ? "Dipublikasikan" : "Disembunyikan"}
        </span>
      </TableCell>

      {/* Aksi: Balas + Detail */}
      <TableCell className="px-4 py-4 text-right">
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onReply?.(review)}
            className="h-8 cursor-pointer border-neutral-800 bg-transparent text-xs text-neutral-300 hover:bg-neutral-800"
          >
            {review.isReplied ? "Lihat Balasan" : "Balas"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDetail?.(review)}
            className="h-8 cursor-pointer border-neutral-800 bg-transparent text-xs text-neutral-300 hover:bg-neutral-800"
          >
            Detail
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
