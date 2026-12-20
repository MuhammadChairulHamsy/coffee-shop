"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import type { Review } from "@/schemas/review.schema";

type ReviewDetailDialogProps = {
  review: Review | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ReviewDetailDialog({ review, open, onOpenChange }: ReviewDetailDialogProps) {
  if (!review) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Detail Ulasan</DialogTitle>
          <DialogDescription>Informasi lengkap ulasan pelanggan.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 text-sm">
          <div>
            <p className="text-xs text-neutral-500">Pelanggan</p>
            <p className="font-medium text-neutral-100">{review.customerName}</p>
            <p className="text-xs text-neutral-500">{review.customerEmail}</p>
          </div>
          <div>
            <p className="text-xs text-neutral-500">Produk</p>
            <p className="font-medium text-neutral-100">{review.productName}</p>
            <p className="text-xs text-neutral-500">
              {review.productVariant} • {review.productWeight}
            </p>
          </div>
          <div>
            <p className="text-xs text-neutral-500">Rating</p>
            <div className="flex items-center gap-1">
              <Star className="size-4 fill-amber-400 text-amber-400" />
              <span className="font-medium text-neutral-100">{review.rating.toFixed(1)}</span>
            </div>
          </div>
          <div>
            <p className="text-xs text-neutral-500">Ulasan</p>
            <p className="text-neutral-300">{review.comment}</p>
          </div>
          {review.replyMessage && (
            <div className="rounded-lg border border-emerald-900/50 bg-emerald-950/30 p-3">
              <p className="text-xs text-emerald-400">Balasan Tim</p>
              <p className="text-neutral-200">{review.replyMessage}</p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Tutup</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}