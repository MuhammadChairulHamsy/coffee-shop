import { TableCell, TableRow } from "@/components/ui/table";
import { Users } from "lucide-react";

export function UserEmptyState() {
  return (
    <TableRow className="border-neutral-800">
      <TableCell colSpan={6} className="px-4 py-16 text-center">
        <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
          <div className="flex size-12 items-center justify-center rounded-full bg-neutral-900">
            <Users className="size-5 text-neutral-500" />
          </div>
          <p className="text-sm font-medium text-neutral-200">
            Tidak ada pengguna ditemukan
          </p>
          <p className="text-xs text-neutral-500">
            Coba ubah filter atau tambahkan pengguna baru.
          </p>
        </div>
      </TableCell>
    </TableRow>
  );
}