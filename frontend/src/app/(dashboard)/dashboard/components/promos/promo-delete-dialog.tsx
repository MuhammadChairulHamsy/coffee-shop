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
import { useDeletePromo } from "@/hooks/use-promo";
import type { Promo } from "@/schemas/promo.schema";
import { toApiError } from "@/lib/api-error";

type PromoDeleteDialogProps = {
  promo: Promo | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PromoDeleteDialog({
  promo,
  open,
  onOpenChange,
}: PromoDeleteDialogProps) {
  const deleteMutation = useDeletePromo();

  const handleConfirm = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!promo) return;

    try {
      await deleteMutation.mutateAsync(promo.id);
      toast.success("Promo berhasil dihapus");
      onOpenChange(false);
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Hapus Promo?</AlertDialogTitle>
          <AlertDialogDescription>
            Apakah Anda yakin ingin menghapus promo{" "}
            <b className="text-foreground">{promo?.code}</b> ({promo?.name})?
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