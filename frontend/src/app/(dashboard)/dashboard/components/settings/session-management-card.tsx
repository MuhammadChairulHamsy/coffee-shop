"use client";

import { Key, Monitor, Smartphone, Loader2 } from "lucide-react";
import { SettingsCard } from "./setting-card";
import { useSessions } from "@/hooks/use-sessions";
import { parseUserAgent } from "@/lib/user-agent";

export function SessionManagementCard() {
  const {
    sessions,
    isLoading,
    revoke,
    isRevoking,
    revokeOthers,
    isRevokingOthers,
  } = useSessions();

  return (
    <SettingsCard
      title="Perangkat & Sesi Aktif"
      description="Kelola perangkat yang sedang login ke akun Anda."
      icon={<Key className="size-4" />}
    >
      {isLoading ? (
        <div className="flex justify-center py-6">
          <Loader2 className="size-5 animate-spin text-neutral-500" />
        </div>
      ) : sessions.length === 0 ? (
        <p className="text-sm text-neutral-500">Tidak ada sesi aktif.</p>
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => {
            const ua = parseUserAgent(s.userAgent);
            return (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-3 text-sm"
              >
                <div className="flex items-center gap-3">
                  {ua.device === "mobile" ? (
                    <Smartphone className="size-4 text-neutral-400" />
                  ) : (
                    <Monitor className="size-4 text-neutral-400" />
                  )}
                  <div>
                    <p className="text-neutral-200">
                      {ua.browser} · {ua.os}
                    </p>
                    <p className="text-xs text-neutral-500">
                      IP: {s.ipAddress ?? "-"} · Terakhir aktif:{" "}
                      {new Date(s.updatedAt).toLocaleString("id-ID")}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => revoke(s.id)}
                  disabled={isRevoking}
                  className="rounded-lg border border-rose-900 px-3 py-1 text-xs text-rose-400 hover:bg-rose-950/30 disabled:opacity-50"
                >
                  Cabut
                </button>
              </div>
            );
          })}
          {sessions.length > 1 && (
            <button
              onClick={() => revokeOthers()}
              disabled={isRevokingOthers}
              className="w-full rounded-lg border border-rose-900 px-4 py-2 text-xs text-rose-400 hover:bg-rose-950/30 disabled:opacity-50"
            >
              Cabut Semua Sesi Lain
            </button>
          )}
        </div>
      )}
    </SettingsCard>
  );
}