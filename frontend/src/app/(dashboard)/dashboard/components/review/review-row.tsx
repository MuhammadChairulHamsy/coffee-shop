import {
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Review } from "@/types/review";

export function ReviewRow({ review }: { review: Review }) {
  return (
    <TableRow className="border-neutral-800 hover:bg-neutral-900/50">
      {/* Pelanggan */}
      <TableCell className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar className="size-9 border border-neutral-800 bg-neutral-900">
            <AvatarFallback className="bg-neutral-800 text-xs font-bold text-neutral-300">
              {review.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-neutral-200">{review.customer}</span>
            <span className="text-[11px] text-neutral-500">{review.location}</span>
          </div>
        </div>
      </TableCell>

      {/* Produk */}
      <TableCell className="px-4 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-neutral-200">{review.product}</span>
          <span className="text-[11px] text-neutral-500">{review.detail}</span>
        </div>
      </TableCell>

      {/* Rating */}
      <TableCell className="px-4 py-3 text-center">
        <span className="flex items-center justify-center gap-1 text-sm font-bold text-amber-500">
          {review.rating.toFixed(1)} <Star className="size-3.5 fill-amber-500" />
        </span>
      </TableCell>

      {/* Ulasan */}
      <TableCell className="max-w-xs px-4 py-3">
        <p className="line-clamp-2 text-xs leading-relaxed text-neutral-400">
          {review.comment}
        </p>
      </TableCell>

      {/* Tanggal */}
      <TableCell className="px-4 py-3 text-xs text-neutral-400">
        {review.date}
      </TableCell>

      {/* Status */}
      <TableCell className="px-4 py-3">
        <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold", review.statusColor)}>
          {review.status}
        </span>
      </TableCell>

      {/* Aksi */}
      <TableCell className="px-4 py-3 text-right">
        <Button
          variant="outline"
          size="sm"
          className="h-7 cursor-pointer rounded-md border-neutral-800 bg-transparent text-[11px] text-neutral-300 hover:bg-neutral-800"
        >
          Detail
        </Button>
      </TableCell>
    </TableRow>
  );
}