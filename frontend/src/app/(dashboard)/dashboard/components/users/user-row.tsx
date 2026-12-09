import { TableCell, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, UserX } from "lucide-react";
import { cn } from "@/lib/utils";
import type { User } from "@/constants/users-data";

export function UserRow({ user }: { user: User }) {
  // Logika warna status
  const statusColor = {
    Aktif: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    Pending: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    Nonaktif: "text-neutral-400 bg-neutral-500/10 border-neutral-500/20",
  }[user.status];

  return (
    <TableRow className="border-neutral-800 hover:bg-neutral-900/50">
      {/* Checkbox */}
      <TableCell className="w-12 px-4 py-3">
        <input
          type="checkbox"
          className="size-3.5 cursor-pointer rounded border-neutral-700 bg-neutral-900"
        />
      </TableCell>

      {/* Pengguna (Avatar + Nama) */}
      <TableCell className="px-4 py-3 align-middle">
        <div className="flex items-center gap-3">
          <Avatar className="size-8 shrink-0 border border-neutral-800 bg-neutral-900">
            <AvatarFallback className="bg-neutral-800 text-[10px] font-bold text-neutral-300">
              {user.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold text-neutral-200">
              {user.name}
            </span>
            <span className="truncate text-[11px] text-neutral-500">
              {user.email}
            </span>
          </div>
        </div>
      </TableCell>

      {/* Role */}
      <TableCell className="px-4 py-3 align-middle">
        <span className="text-xs font-medium text-neutral-300">
          {user.role}
        </span>
      </TableCell>

      {/* Status */}
      <TableCell className="px-4 py-3 align-middle">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
            statusColor
          )}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {user.status}
        </span>
      </TableCell>

      {/* Terakhir Aktif */}
      <TableCell className="px-4 py-3 text-xs text-neutral-400 align-middle">
        {user.lastActive}
      </TableCell>

      {/* Aksi */}
      <TableCell className="px-4 py-3 text-right align-middle">
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-7 cursor-pointer text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
            title="Edit Pengguna"
          >
            <Pencil className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 cursor-pointer text-neutral-400 hover:bg-neutral-800 hover:text-rose-400"
            title="Hapus Pengguna"
          >
            <Trash2 className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 cursor-pointer text-neutral-400 hover:bg-neutral-800 hover:text-amber-400"
            title="Suspend/Nonaktifkan"
          >
            <UserX className="size-3.5" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}