"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import type { AuditLogEntry } from "@/types/audit";
import { AuditLogDetailModal } from "./audit-log-detail-modal";

export function AuditLogChangedFields({ entry }: { entry: AuditLogEntry }) {
  const fields = entry.meta?.changedFields ?? [];
  const [open, setOpen] = React.useState(false);

  if (fields.length === 0) {
    return <span className="text-neutral-600">-</span>;
  }

  const visible = fields.slice(0, 3);
  const rest = fields.length - visible.length;

  return (
    <div className="space-y-1">
      <div className="flex flex-wrap gap-1">
        {visible.map((f) => (
          <Badge
            key={f}
            variant="outline"
            className="rounded-full border-neutral-700 bg-neutral-900 px-2 py-0.5 text-[11px] font-normal text-neutral-300"
          >
            {f}
          </Badge>
        ))}
        {rest > 0 && (
          <button
            onClick={() => setOpen(true)}
            className="rounded-full border border-neutral-700 px-2 py-0.5 text-[11px] text-neutral-400 hover:bg-neutral-800"
          >
            +{rest} lainnya
          </button>
        )}
      </div>

      <AuditLogDetailModal
        entry={entry}
        fields={fields}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}