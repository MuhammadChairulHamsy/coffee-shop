"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { auditService } from "@/services/audit.service";
import { History, Eye } from "lucide-react";
import type { AuditLogEntry } from "@/types/audit";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

const ACTION_LABEL: Record<string, string> = {
  UPDATE_SETTINGS: "Ubah Pengaturan Toko",
  ENABLE_2FA: "Aktifkan 2FA",
  DISABLE_2FA: "Nonaktifkan 2FA",
  CHANGE_PASSWORD: "Ubah Password",
};

const ACTION_VARIANT: Record<
  string,
  "default" | "secondary" | "destructive" | "outline"
> = {
  UPDATE_SETTINGS: "secondary",
  ENABLE_2FA: "default",
  DISABLE_2FA: "destructive",
  CHANGE_PASSWORD: "outline",
};

function getInitials(name?: string) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function formatValue(val: unknown) {
  if (val === null || val === undefined) return "-";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

function ChangedFieldsCell({ entry }: { entry: AuditLogEntry }) {
  const fields = entry.meta?.changedFields ?? [];
  const [open, setOpen] = React.useState(false);

  if (fields.length === 0) return <span className="text-neutral-600">-</span>;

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

      {/* Dialog detail sederhana */}
      {open && (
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
                onClick={() => setOpen(false)}
                className="border-neutral-700 text-neutral-300"
              >
                Tutup
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AuditLogPage() {
  const [entity, setEntity] = React.useState("StoreSettings");

  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["audit-logs", entity],
    queryFn: () => auditService.list({ entity, limit: 50 }),
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-neutral-50">
            <History className="size-5" /> Audit Log
          </h1>
          <p className="text-sm text-neutral-400">
            Riwayat perubahan pengaturan dan aksi keamanan.
          </p>
        </div>

        <Select
          value={entity}
          onValueChange={(value) => {
            if (value) setEntity(value);
          }}
        >
          <SelectTrigger className="w-48 border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200">
            <SelectValue placeholder="Pilih entity" />
          </SelectTrigger>
          <SelectContent className="border-neutral-800 bg-neutral-900">
            <SelectItem value="StoreSettings">Store Settings</SelectItem>
            <SelectItem value="User">User</SelectItem>
            <SelectItem value="TwoFactor">Two Factor</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Tabel */}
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
                    <Badge
                      variant={ACTION_VARIANT[log.action] ?? "secondary"}
                      className="rounded-full"
                    >
                      {ACTION_LABEL[log.action] ?? log.action}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <ChangedFieldsCell entry={log} />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}