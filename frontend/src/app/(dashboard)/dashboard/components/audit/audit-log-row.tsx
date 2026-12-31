"use client";

import { TableCell, TableRow } from "@/components/ui/table";
import type { AuditLog } from "@/schemas/audit.schema";
import {
  getInitials,
  getModuleLabel,
  summarizeChanges,
} from "@/lib/audit-meta";
import { AuditLogActionBadge } from "./audit-log-action-badge";

type AuditLogRowProps = {
  log: AuditLog;
  onDetail: (log: AuditLog) => void;
};

export function AuditLogRow({ log, onDetail }: AuditLogRowProps) {
  return (
    <TableRow className="border-neutral-800 bg-neutral-950 hover:bg-neutral-900/50">
      <TableCell className="whitespace-nowrap text-xs text-neutral-400">
        {new Date(log.createdAt).toLocaleString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
        <span className="ml-1 text-[10px] text-neutral-600">WIB</span>
      </TableCell>

      <TableCell>
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-[11px] font-semibold text-neutral-200">
            {getInitials(log.user.name)}
          </div>
          <div>
            <div className="text-sm font-medium text-neutral-200">
              {log.user.name}
            </div>
            <div className="text-[11px] text-neutral-500">
              {log.user.role ?? log.user.email}
            </div>
          </div>
        </div>
      </TableCell>

      <TableCell>
        <AuditLogActionBadge action={log.action} />
      </TableCell>

      <TableCell>
        <div className="text-sm text-neutral-200">
          {getModuleLabel(log.entity)}
          {log.meta?.target && (
            <span className="text-neutral-400"> · {log.meta.target}</span>
          )}
        </div>
      </TableCell>

      <TableCell className="max-w-xs">
        <p className="line-clamp-2 text-xs text-neutral-400">
          {summarizeChanges(log)}
        </p>
      </TableCell>

      <TableCell className="whitespace-nowrap font-mono text-xs text-neutral-400">
        {log.meta?.ipAddress ?? log.ipAddress ?? "-"}
      </TableCell>

      <TableCell className="text-right">
        <button
          onClick={() => onDetail(log)}
          className="rounded-md border border-neutral-700 px-3 py-1 text-xs text-neutral-300 hover:bg-neutral-800"
        >
          Detail
        </button>
      </TableCell>
    </TableRow>
  );
}