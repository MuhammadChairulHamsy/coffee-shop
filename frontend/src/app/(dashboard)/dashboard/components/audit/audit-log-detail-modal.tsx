"use client";

import { X } from "lucide-react";
import type { AuditLog } from "@/schemas/audit.schema";

function formatValue(val: unknown) {
  if (val === null || val === undefined) return "-";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

type Props = {
  entry: AuditLog;
  open: boolean;
  onClose: () => void;
};

export function AuditLogDetailModal({ entry, open, onClose }: Props) {
  if (!open) return null;

  const fields = entry.meta?.changedFields ?? [];
  const before = entry.meta?.before ?? {};
  const after = entry.meta?.after ?? {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[80vh] w-full max-w-lg overflow-x-hidden overflow-y-auto rounded-xl border border-neutral-800 bg-neutral-900 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-neutral-100">
            Detail Aktivitas
          </h3>
          <button
            onClick={onClose}
            className="text-neutral-500 hover:text-neutral-200"
            aria-label="Tutup"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2 rounded-lg border border-neutral-800 bg-neutral-950 p-3">
            <div className="min-w-0">
              <p className="text-neutral-500">Waktu</p>
              <p className="wrap-break-words text-neutral-200">
                {new Date(entry.createdAt).toLocaleString("id-ID")}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-neutral-500">Pengguna</p>
              <p className="wrap-break-words text-neutral-200">{entry.user.name}</p>
              <p className="break-all text-neutral-500">{entry.user.email}</p>
            </div>
            <div className="min-w-0">
              <p className="text-neutral-500">Modul & Target</p>
              <p className="wrap-break-words text-neutral-200">
                {entry.meta?.module ?? entry.entity}
                {entry.meta?.target ? ` · ${entry.meta.target}` : ""}
              </p>
            </div>
            <div className="min-w-0">
              <p className="text-neutral-500">Alamat IP</p>
              <p className="break-all text-neutral-200">
                {entry.meta?.ipAddress ?? entry.ipAddress ?? "-"}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-2 font-medium text-neutral-300">
              Detail Perubahan
            </p>
            <div className="space-y-2">
              {fields.length === 0 ? (
                <p className="text-neutral-500">
                  Tidak ada field yang berubah.
                </p>
              ) : (
                fields.map((f) => (
                  <div
                    key={f}
                    className="flex flex-col gap-1.5 rounded-lg border border-neutral-800 bg-neutral-950 p-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4"
                  >
                    <span className="shrink-0 font-medium text-neutral-300">
                      {f}
                    </span>
                    <span className="min-w-0 break-all text-right font-mono text-[11px] text-neutral-400">
                      <span className="text-rose-400">
                        {formatValue(before[f])}
                      </span>
                      {" → "}
                      <span className="text-emerald-400">
                        {formatValue(after[f])}
                      </span>
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg border border-neutral-700 px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-800"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}