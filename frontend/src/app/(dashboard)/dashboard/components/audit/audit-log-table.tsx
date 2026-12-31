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
import { DataPagination } from "@/components/data-pagination";
import { AuditTableProps } from "@/types/audit";
import { AuditLogRow } from "./audit-log-row";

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
              <AuditLogRow key={log.id} log={log} onDetail={onDetail} />
            ))
          )}
        </TableBody>
      </Table>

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