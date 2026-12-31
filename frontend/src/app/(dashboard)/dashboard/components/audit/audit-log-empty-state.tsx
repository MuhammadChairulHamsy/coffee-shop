import { TableCell, TableRow } from "@/components/ui/table";
import { History } from "lucide-react";

export function AuditLogEmptyState() {
  return (
    <TableRow className="border-neutral-800">
      <TableCell colSpan={7} className="px-4 py-16 text-center">
        <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
          <div className="flex size-12 items-center justify-center rounded-full bg-neutral-900">
            <History className="size-5 text-neutral-500" />
          </div>
          <p className="text-sm font-medium text-neutral-200">
            Tidak ada catatan aktivitas
          </p>
          <p className="text-xs text-neutral-500">
            Coba ubah filter atau rentang waktu untuk melihat log lainnya.
          </p>
        </div>
      </TableCell>
    </TableRow>
  );
}