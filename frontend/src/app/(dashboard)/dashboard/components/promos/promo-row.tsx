"use client";

import { TableCell, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatIDR } from "@/utils/format";
import type { Promo } from "@/schemas/promo.schema";

type PromoRowProps = {
  promo: Promo;
  onEdit: (promo: Promo) => void;
  onDelete: (promo: Promo) => void;
  isSelected?: boolean;
  onSelectOne?: (id: number, checked: boolean) => void;
};

export function PromoRow({
  promo,
  onEdit,
  onDelete,
  isSelected,
  onSelectOne,
}: PromoRowProps) {
  const usagePercent =
    promo.usageLimit > 0
      ? Math.min(100, Math.round((promo.usedCount / promo.usageLimit) * 100))
      : 0;

  const now = new Date();
  const start = new Date(promo.startDate);
  const end = new Date(promo.endDate);

  let statusLabel = "Aktif";
  let statusColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";

  if (!promo.isActive) {
    statusLabel = "Berakhir";
    statusColor = "bg-neutral-800 text-neutral-400 border-neutral-700";
  } else if (now < start) {
    statusLabel = "Terjadwal";
    statusColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
  } else if (now > end) {
    statusLabel = "Berakhir";
    statusColor = "bg-neutral-800 text-neutral-400 border-neutral-700";
  }

  return (
    <TableRow className="border-neutral-800 hover:bg-white/5 transition-colors">
      {/* Checkbox */}
      <TableCell className="px-4 py-4">
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) =>
            onSelectOne?.(promo.id, Boolean(checked))
          }
          className="border-neutral-700"
          aria-label={`Pilih promo ${promo.code}`}
        />
      </TableCell>

      {/* Kode & Nama */}
      <TableCell className="px-4 py-4">
        <div className="font-mono font-bold text-white text-xs">
          {promo.code}
        </div>
        <div className="text-xs text-neutral-400 mt-0.5">{promo.name}</div>
      </TableCell>

      {/* Tipe Diskon */}
      <TableCell className="px-4 py-4 text-xs text-neutral-300 capitalize">
        {promo.type === "PERCENTAGE" ? "Persentase" : "Nominal"}
      </TableCell>

      {/* Nilai Potongan */}
      <TableCell className="px-4 py-4 font-bold text-white text-xs">
        {promo.type === "PERCENTAGE"
          ? `${promo.value}%`
          : formatIDR(promo.value)}
      </TableCell>

      {/* Penggunaan + Progress Bar */}
      <TableCell className="px-4 py-4">
        <div className="flex flex-col gap-1.5 max-w-36">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white">
              {promo.usedCount} / {promo.usageLimit}
            </span>
            <span className="text-[10px] text-neutral-500">
              {usagePercent}%
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-neutral-800 overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full",
                usagePercent >= 100 ? "bg-neutral-500" : "bg-emerald-500",
              )}
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>
      </TableCell>

      {/* Masa Berlaku */}
      <TableCell className="px-4 py-4 text-xs text-neutral-400">
        <div>
          {new Date(promo.startDate).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>
        <div className="text-[10px] text-neutral-500">
          s/d{" "}
          {new Date(promo.endDate).toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>
      </TableCell>

      {/* Status */}
      <TableCell className="px-4 py-4">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
            statusColor,
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {statusLabel}
        </span>
      </TableCell>

      {/* Aksi */}
      <TableCell className="px-4 py-4 text-right">
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(promo)}
            className="h-7 w-7 text-neutral-400 hover:text-white"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            onClick={() => onDelete(promo)}
            size="icon"
            className="h-7 w-7 text-neutral-400 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
}
