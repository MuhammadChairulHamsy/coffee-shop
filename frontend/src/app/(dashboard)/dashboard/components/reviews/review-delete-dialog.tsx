"use client";

import { toast } from "sonner";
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
import { Loader2 } from "lucide-react";
import { toApiError } from "@/lib/api-error";
import { useDeleteReview } from "@/hooks/use-reviews";
import { Review } from "@/schemas/review.schema";

type ReviewDeleteDialogProps = {
  review: Review | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ReviewDeleteDialog({
  review,
  open,
  onOpenChange,
}: ReviewDeleteDialogProps) {
  const deleteMutation = useDeleteReview();

  const handleConfirm = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!review) return;

    try {
      await deleteMutation.mutateAsync(review.id);
      toast.success("Ulasan berhasil dihapus");
      onOpenChange(false);
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Review?</AlertDialogTitle>
          <AlertDialogDescription>
            Apakah Anda yakin ingin menghapus review dari{" "}
            <b className="text-foreground">{review?.customerName}</b> untuk
            produk <b className="text-foreground">{review?.productName}</b>?
            Tindakan ini tidak bisa dibatalkan.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteMutation.isPending}>
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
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
  );
}
