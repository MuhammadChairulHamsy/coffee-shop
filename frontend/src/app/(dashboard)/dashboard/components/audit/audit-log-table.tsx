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
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getInitials,
  getModuleLabel,
  summarizeChanges,
} from "@/lib/audit-meta";
import { AuditLogActionBadge } from "./audit-log-action-badge";
import { DataPagination } from "@/components/data-pagination";
import { AuditTableProps } from "@/types/audit";

export function AuditLogTable({
  logs,
  meta,
  isLoading,
  isError,
  error,
  page,
  onPageChange,
  onRetry,
  onDetail,
}: AuditTableProps) {
  if (isError) {
    return (
      <div className="flex h-40 flex-col items-center justify-center gap-3 rounded-xl border border-rose-900/50 bg-rose-950/20 px-6 text-sm text-rose-400">
        <div className="flex items-center gap-2">
          <AlertCircle className="size-4" />
          Gagal memuat audit log. {error?.message}
        </div>
        {onRetry && (
          <Button
            size="sm"
            variant="outline"
            onClick={onRetry}
            className="border-rose-900 text-rose-300 hover:bg-rose-950/40"
          >
            <RefreshCw className="mr-2 size-3.5" /> Coba lagi
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
      <Table>
        <TableHeader className="bg-neutral-900">
          <TableRow className="border-neutral-800 hover:bg-neutral-900">
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Waktu
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Pengguna
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Aksi
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Modul & Target
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Detail Perubahan
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Alamat IP
            </TableHead>
            <TableHead className="text-right text-[11px] uppercase text-neutral-500">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <TableRow key={i} className="border-neutral-800">
                {Array.from({ length: 7 }).map((__, j) => (
                  <TableCell key={j}>
                    <Skeleton className="h-4 w-full bg-neutral-800" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : logs.length === 0 ? (
            <TableRow className="border-neutral-800">
              <TableCell
                colSpan={7}
                className="py-12 text-center text-sm text-neutral-500"
              >
                Belum ada catatan aktivitas.
              </TableCell>
            </TableRow>
          ) : (
            logs.map((log) => (
              <TableRow
                key={log.id}
                className="border-neutral-800 bg-neutral-950 hover:bg-neutral-900/50"
              >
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
                      <span className="text-neutral-400">
                        {" "}
                        · {log.meta.target}
                      </span>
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
            ))
          )}
        </TableBody>
      </Table>

      {/* Pagination Footer */}
      <div className="flex flex-col gap-3 border-t border-neutral-800 p-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-neutral-500">
          Menampilkan {logs.length} dari {meta?.total ?? 0} audit log
        </span>
        <DataPagination
          currentPage={page}
          totalPages={meta?.totalPages ?? 1}
          onPageChange={onPageChange}
          className="mx-0 w-auto"
        />
      </div>
    </div>
  );
}
