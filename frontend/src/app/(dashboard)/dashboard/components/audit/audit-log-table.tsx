"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import type { AuditLogEntry } from "@/types/audit";
import { AuditLogActionBadge } from "./audit-log-action-badge";
import { AuditLogChangedFields } from "./audit-log-changed-fields";

function getInitials(name?: string) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

type Props = {
  logs: AuditLogEntry[];
  isLoading: boolean;
};

export function AuditLogTable({ logs, isLoading }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
      <Table>
        <TableHeader className="bg-neutral-900">
          <TableRow className="border-neutral-800 hover:bg-neutral-900">
            <TableHead className="text-neutral-400">Waktu</TableHead>
            <TableHead className="text-neutral-400">Pengguna</TableHead>
            <TableHead className="text-neutral-400">Aksi</TableHead>
            <TableHead className="text-neutral-400">Field Berubah</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i} className="border-neutral-800">
                <TableCell>
                  <Skeleton className="h-4 w-32 bg-neutral-800" />
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Skeleton className="size-8 rounded-full bg-neutral-800" />
                    <div className="space-y-1">
                      <Skeleton className="h-3 w-28 bg-neutral-800" />
                      <Skeleton className="h-3 w-36 bg-neutral-800" />
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Skeleton className="h-5 w-28 bg-neutral-800" />
                </TableCell>
                <TableCell>
                  <Skeleton className="h-4 w-36 bg-neutral-800" />
                </TableCell>
              </TableRow>
            ))
          ) : logs.length === 0 ? (
            <TableRow className="border-neutral-800">
              <TableCell
                colSpan={4}
                className="py-12 text-center text-sm text-neutral-500"
              >
                Belum ada catatan.
              </TableCell>
            </TableRow>
          ) : (
            logs.map((log) => (
              <TableRow
                key={log.id}
                className="border-neutral-800 bg-neutral-950 hover:bg-neutral-900/40"
              >
                <TableCell className="whitespace-nowrap text-neutral-300">
                  {new Date(log.createdAt).toLocaleString("id-ID")}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-semibold text-neutral-200">
                      {getInitials(log.user.name)}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-neutral-200">
                        {log.user.name}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {log.user.email}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <AuditLogActionBadge action={log.action} />
                </TableCell>
                <TableCell>
                  <AuditLogChangedFields entry={log} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}