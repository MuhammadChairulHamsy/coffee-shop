"use client";

import { Button } from "@/components/ui/button";
import type { AuditLogEntry } from "@/types/audit";

function formatValue(val: unknown) {
  if (val === null || val === undefined) return "-";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

type Props = {
  entry: AuditLogEntry;
  fields: string[];
  open: boolean;
  onClose: () => void;
};

export function AuditLogDetailModal({ entry, fields, open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-xl border border-neutral-800 bg-neutral-900 p-6">
        <h3 className="mb-4 text-sm font-semibold text-neutral-100">
          Detail Perubahan
        </h3>
        <div className="space-y-2 text-xs">
          {fields.map((f) => (
            <div
              key={f}
              className="flex items-start justify-between gap-4 rounded-lg border border-neutral-800 bg-neutral-950 p-2"
            >
              <span className="font-medium text-neutral-300">{f}</span>
              <span className="text-right text-neutral-400">
                <span className="text-rose-400">
                  {formatValue(entry.meta?.before?.[f])}
                </span>
                {" → "}
                <span className="text-emerald-400">
                  {formatValue(entry.meta?.after?.[f])}
                </span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            size="sm"
            variant="outline"
            onClick={onClose}
            className="border-neutral-700 text-neutral-300"
          >
            Tutup
          </Button>
        </div>
      </div>
    </div>
  );
}