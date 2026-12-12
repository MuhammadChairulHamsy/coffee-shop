import { TableCell, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, UserCheck, UserX } from "lucide-react";
import { cn } from "@/lib/utils";
import type { User } from "@/schemas/user.schema";
import { formatDate } from "@/utils/format";
import { Checkbox } from "@/components/ui/checkbox";

type UserRowProps = {
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  isSelected: boolean;
  onSelectOne: (id: string, checked: boolean) => void;
  onSuspend: (user: User) => void;
};

export function UserRow({
  user,
  onEdit,
  onDelete,
  isSelected,
  onSelectOne,
  onSuspend,
}: UserRowProps) {
  const initials = user.name ? user.name.substring(0, 2).toUpperCase() : "U";
  // Logika warna status
  const statusColor =
    {
      active: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
      pending: "text-amber-500 bg-amber-500/10 border-amber-500/20",
      inactive: "text-neutral-400 bg-neutral-500/10 border-neutral-500/20",
    }[user.status.toLowerCase()] || "text-neutral-400 bg-neutral-500/10";

  // Label teks
  const statusLabel =
    {
      active: "Aktif",
      pending: "Pending",
      inactive: "Nonaktif",
    }[user.status.toLowerCase()] || user.status;

  return (
    <TableRow className="border-neutral-800 hover:bg-neutral-900/50">
      {/* Checkbox */}
      <TableCell className="w-12 px-4 py-3">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelectOne(user.id, Boolean(checked))}
          aria-label={`Pilih ${user.name}`}
          className="border-neutral-700"
        />
      </TableCell>

      {/* Pengguna (Avatar + Nama) */}
      <TableCell className="px-4 py-3 align-middle">
        <div className="flex items-center gap-3">
          <Avatar className="size-8 shrink-0 border border-neutral-800 bg-neutral-900">
            <AvatarImage src={user.image ?? undefined} />
            <AvatarFallback className="bg-neutral-800 text-[10px] font-bold text-neutral-300">
              {initials}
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
            statusColor,
          )}
        >
          <span className="size-1.5 rounded-full bg-current" />
          {statusLabel}
        </span>
      </TableCell>

      {/* Terakhir Aktif */}
      <TableCell className="px-4 py-3 text-xs text-neutral-400 align-middle">
        {formatDate(user.createdAt)}
      </TableCell>

      {/* Aksi */}
      <TableCell className="px-4 py-3 text-right align-middle">
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(user)}
            className="size-7 cursor-pointer text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
            title="Edit Pengguna"
          >
            <Pencil className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(user)}
            className="size-7 cursor-pointer text-neutral-400 hover:bg-neutral-800 hover:text-rose-400"
            title="Hapus Pengguna"
          >
            <Trash2 className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onSuspend(user)}
            className={cn(
              "size-7 cursor-pointer text-neutral-400 hover:bg-neutral-800",
              user.status === "active"
                ? "hover:text-amber-400"
                : "hover:text-emerald-400",
            )}
            title={user.status === "active" ? "Nonaktifkan" : "Aktifkan"}
          >
            {user.status === "active" ? (
              <UserX className="size-3.5" />
            ) : (
              <UserCheck className="size-3.5" /> 
            )}
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
