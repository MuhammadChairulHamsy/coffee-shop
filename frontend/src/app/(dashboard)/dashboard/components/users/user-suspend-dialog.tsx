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
import { useUpdateUserStatus } from "@/hooks/use-users";
import type { User } from "@/schemas/user.schema";
import { Loader2 } from "lucide-react";

type UserSuspendDialogProps = {
  user: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function UserSuspendDialog({
  user,
  open,
  onOpenChange,
}: UserSuspendDialogProps) {
  // ✅ Panggil hook mutasinya
  const updateStatusMutation = useUpdateUserStatus();

  const isSuspending = user?.status === "active";

  const handleConfirm = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      await updateStatusMutation.mutateAsync({
        id: user.id,
        status: isSuspending ? "inactive" : "active",
      });

      toast.success(
        `Pengguna berhasil ${isSuspending ? "dinonaktifkan" : "diaktifkan kembali"}`,
      );
      onOpenChange(false);
    } catch (error) {
      toast.error("Gagal mengubah status pengguna");
    }
  };

  if (!user) return null;

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isSuspending ? "Nonaktifkan Pengguna?" : "Aktifkan Kembali Pengguna?"}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isSuspending ? (
              <>
                Pengguna <b>{user.name}</b> tidak akan bisa login atau melakukan
                transaksi sampai akunnya diaktifkan kembali.
              </>
            ) : (
              <>
                Pengguna <b>{user.name}</b> akan bisa login dan mengakses sistem
                kembali.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={updateStatusMutation.isPending}>
            Batal
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={updateStatusMutation.isPending}
            className={
              isSuspending
                ? "bg-amber-600 hover:bg-amber-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            }
          >
            {updateStatusMutation.isPending && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {isSuspending ? "Ya, Suspend" : "Ya, Aktifkan"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
