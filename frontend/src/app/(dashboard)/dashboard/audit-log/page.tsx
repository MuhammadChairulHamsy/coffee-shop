"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { auditService } from "@/services/audit.service";
import { Loader2, History } from "lucide-react";
import { AuditLogEntry } from "@/types/audit";

const ACTION_LABEL: Record<string, string> = {
  UPDATE_SETTINGS: "Ubah Pengaturan Toko",
  ENABLE_2FA: "Aktifkan 2FA",
  DISABLE_2FA: "Nonaktifkan 2FA",
  CHANGE_PASSWORD: "Ubah Password",
};

function formatMeta(entry: AuditLogEntry) {
  const fields = entry.meta?.changedFields;
  if (!fields || fields.length === 0) return "-";
  return fields.join(", ");
}

export default function AuditLogPage() {
  const [entity, setEntity] = React.useState("StoreSettings");

  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["audit-logs", entity],
    queryFn: () => auditService.list({ entity, limit: 50 }),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-50 flex items-center gap-2">
            <History className="size-5" /> Audit Log
          </h1>
          <p className="text-sm text-neutral-400">
            Riwayat perubahan pengaturan dan aksi keamanan.
          </p>
        </div>

        <select
          value={entity}
          onChange={(e) => setEntity(e.target.value)}
          className="rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2 text-sm text-neutral-200"
        >
          <option value="StoreSettings">Store Settings</option>
          <option value="User">User</option>
          <option value="TwoFactor">Two Factor</option>
        </select>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10">
          <Loader2 className="size-6 animate-spin text-neutral-500" />
        </div>
      ) : logs.length === 0 ? (
        <p className="text-sm text-neutral-500">Belum ada catatan.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-neutral-800">
          <table className="w-full text-sm">
            <thead className="bg-neutral-900 text-neutral-400">
              <tr>
                <th className="px-4 py-3 text-left">Waktu</th>
                <th className="px-4 py-3 text-left">Pengguna</th>
                <th className="px-4 py-3 text-left">Aksi</th>
                <th className="px-4 py-3 text-left">Field Berubah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {logs.map((log) => (
                <tr key={log.id} className="bg-neutral-950">
                  <td className="px-4 py-3 text-neutral-300">
                    {new Date(log.createdAt).toLocaleString("id-ID")}
                  </td>
                  <td className="px-4 py-3 text-neutral-200">
                    <div>{log.user.name}</div>
                    <div className="text-xs text-neutral-500">
                      {log.user.email}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-neutral-200">
                    {ACTION_LABEL[log.action] ?? log.action}
                  </td>
                  <td className="px-4 py-3 text-neutral-400">
                    {formatMeta(log)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
