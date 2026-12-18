"use client";

import { Pencil, Trash2, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatIDR } from "@/utils/format";
import type { Promo } from "@/schemas/promo.schema";

type PromoGridProps = {
  promos: Promo[];
  onEdit: (promo: Promo) => void;
  onDelete: (promo: Promo) => void;
};

export function PromoGrid({ promos, onEdit, onDelete }: PromoGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {promos.map((promo) => {
        const usagePercent =
          promo.usageLimit > 0
            ? Math.min(100, Math.round((promo.usedCount / promo.usageLimit) * 100))
            : 0;

        const now = new Date();
        const start = new Date(promo.startDate);
        const end = new Date(promo.endDate);

        let statusLabel = "Aktif";
        let statusColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
        if (!promo.isActive || now > end) {
          statusLabel = "Berakhir";
          statusColor = "bg-neutral-800 text-neutral-400 border-neutral-700";
        } else if (now < start) {
          statusLabel = "Terjadwal";
          statusColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";
        }

        return (
          <div
            key={promo.id}
            className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-950 p-4 shadow-sm transition-colors hover:border-neutral-700"
          >
            {/* Header: Icon + Status */}
            <div className="mb-4 flex items-start justify-between">
              <div className="flex size-10 items-center justify-center rounded-lg bg-neutral-900">
                <Ticket className="size-5 text-neutral-400" />
              </div>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold",
                  statusColor,
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {statusLabel}
              </span>
            </div>

            {/* Code & Name */}
            <div className="mb-3">
              <div className="mb-1 w-fit rounded bg-neutral-800 px-2 py-1 font-mono text-[11px] font-bold text-white">
                {promo.code}
              </div>
              <h3 className="text-sm font-semibold text-neutral-50 line-clamp-1">
                {promo.name}
              </h3>
            </div>

            {/* Value & Type */}
            <div className="mb-3 flex items-baseline gap-2">
              <span className="text-lg font-bold text-white">
                {promo.type === "PERCENTAGE" ? `${promo.value}%` : formatIDR(promo.value)}
              </span>
              <span className="text-[10px] uppercase text-neutral-500">
                {promo.type === "PERCENTAGE" ? "Persentase" : "Nominal"}
              </span>
            </div>

            {/* Usage Progress */}
            <div className="mb-3 flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-400">
                  {promo.usedCount} / {promo.usageLimit}
                </span>
                <span className="text-[10px] text-neutral-500">{usagePercent}%</span>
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

            {/* Action Buttons */}
            <div className="mt-auto flex gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 cursor-pointer"
                onClick={() => onEdit(promo)}
              >
                <Pencil className="mr-2 size-3.5" /> Edit
              </Button>
              <Button
                variant="destructive"
                size="sm"
                className="flex-1 cursor-pointer"
                onClick={() => onDelete(promo)}
              >
                <Trash2 className="mr-2 size-3.5" /> Hapus
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}