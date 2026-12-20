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
import { Loader2, Star, Trash2 } from "lucide-react";
import type { Review } from "@/schemas/review.schema";
import { useDeleteReview } from "@/hooks/use-reviews";
import React from "react";
import { toast } from "sonner";
import { toApiError } from "@/lib/api-error";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type ReviewDetailDialogProps = {
  review: Review | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted?: () => void;
};

export function ReviewDetailDialog({
  review,
  open,
  onOpenChange,
  onDeleted,
}: ReviewDetailDialogProps) {
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const deleteMutation = useDeleteReview();
  if (!review) return null;

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    try {
      await deleteMutation.mutateAsync(review.id);
      toast.success("Ulasan berhasil dihapus");
      setConfirmOpen(false);
      onOpenChange(false);
      onDeleted?.();
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Detail Ulasan</DialogTitle>
            <DialogDescription>
              Informasi lengkap ulasan pelanggan.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 text-sm">
            <div>
              <p className="text-xs text-neutral-500">Pelanggan</p>
              <p className="font-medium text-neutral-100">
                {review.customerName}
              </p>
              <p className="text-xs text-neutral-500">{review.customerEmail}</p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Produk</p>
              <p className="font-medium text-neutral-100">
                {review.productName}
              </p>
              <p className="text-xs text-neutral-500">
                {review.productVariant} • {review.productWeight}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-500">Rating</p>
              <div className="flex items-center gap-1">
                <Star className="size-4 fill-amber-400 text-amber-400" />
                <span className="font-medium text-neutral-100">
                  {review.rating.toFixed(1)}
                </span>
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

          <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-between">
            <Button
              type="button"
              variant="destructive"
              onClick={() => setConfirmOpen(true)}
              disabled={deleteMutation.isPending}
              className="cursor-pointer"
            >
              <Trash2 className="mr-2 size-4" /> Hapus Ulasan
            </Button>

            <Button
              onClick={() => onOpenChange(false)}
              className="cursor-pointer"
            >
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus Ulasan?</AlertDialogTitle>
            <AlertDialogDescription>
              Ulasan dari <b>{review.customerName}</b> tentang{" "}
              <b>{review.productName}</b> akan dihapus permanen. Tindakan ini
              tidak bisa dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>
              Batal
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              {deleteMutation.isPending && (
                <Loader2 className="mr-2 size-4 animate-spin" />
              )}
              Ya, Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
