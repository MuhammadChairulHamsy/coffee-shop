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
import { useUpdateReviewStatus } from "@/hooks/use-reviews";
import { toApiError } from "@/lib/api-error";
import type { Review } from "@/schemas/review.schema";

type ReviewModerateDialogProps = {
  review: Review | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ReviewModerateDialog({
  review,
  open,
  onOpenChange,
}: ReviewModerateDialogProps) {
  const mutation = useUpdateReviewStatus();
  const isHiding = review?.status === "published";

  const handleConfirm = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!review) return;

    try {
      await mutation.mutateAsync({
        id: review.id,
        status: isHiding ? "hidden" : "published",
      });
      toast.success(
        isHiding ? "Ulasan berhasil disembunyikan" : "Ulasan berhasil dipublikasikan",
      );
      onOpenChange(false);
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  };

  if (!review) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isHiding ? "Sembunyikan Ulasan?" : "Publikasikan Ulasan?"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isHiding ? (
              <>
                Ulasan dari <b>{review.customerName}</b> akan disembunyikan dari
                publik. Anda bisa mempublikasikannya kembali kapan saja.
              </>
            ) : (
              <>
                Ulasan dari <b>{review.customerName}</b> akan dipublikasikan dan
                terlihat oleh pengunjung.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>Batal</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={mutation.isPending}
            className={
              isHiding
                ? "bg-amber-600 hover:bg-amber-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            }
          >
            {mutation.isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
            {isHiding ? "Ya, Sembunyikan" : "Ya, Publikasikan"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}