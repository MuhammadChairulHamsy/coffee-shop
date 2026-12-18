"use client";

import { TableCell, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Star, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/schemas/review.schema";

type ReviewRowProps = {
  review: Review;
  isSelected?: boolean;
  onSelectOne?: (id: number, checked: boolean) => void;
  onDelete?: (review: Review) => void;
};

export function ReviewRow({
  review,
  isSelected,
  onSelectOne,
  onDelete,
}: ReviewRowProps) {
  return (
    <TableRow className="border-neutral-800 hover:bg-white/5">
      <TableCell className="px-4 py-4">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) =>
            onSelectOne?.(review.id, Boolean(checked))
          }
          className="border-neutral-700"
          aria-label={`Pilih ulasan ${review.id}`}
        />
      </TableCell>
      <TableCell className="px-4 py-4">
        <div className="flex flex-col">
          <span className="font-medium text-neutral-50">
            {review.customerName}
          </span>
          <span className="text-xs text-neutral-500">
            {review.customerEmail}
          </span>
        </div>
      </TableCell>
      <TableCell className="px-4 py-4 text-sm text-neutral-300">
        {review.productName}
      </TableCell>
      <TableCell className="px-4 py-4 text-center">
        <div className="flex items-center justify-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={cn(
                "size-3.5",
                i < review.rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-neutral-700",
              )}
            />
          ))}
        </div>
      </TableCell>
      <TableCell className="px-4 py-4 text-xs text-neutral-400 max-w-xs">
        <p className="line-clamp-2">{review.comment}</p>
      </TableCell>
      <TableCell className="px-4 py-4 text-xs text-neutral-400">
        {new Date(review.createdAt).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </TableCell>
      <TableCell className="px-4 py-4">
        <span
          className={cn(
            "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold",
            review.status === "published"
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
              : "border-neutral-700 bg-neutral-800 text-neutral-400",
          )}
        >
          {review.status === "published" ? "Dipublikasikan" : "Disembunyikan"}
        </span>
      </TableCell>
      <TableCell className="px-4 py-4 text-right">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete?.(review)}
          className="size-7 text-neutral-400 hover:text-rose-400"
        >
          <Trash2 className="size-3.5" />
        </Button>
      </TableCell>
    </TableRow>
  );
}