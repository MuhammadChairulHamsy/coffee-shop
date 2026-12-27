"use client";

import * as React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Key, Monitor, Smartphone, Loader2 } from "lucide-react";
import { SettingsCard } from "./setting-card";
import { sessionService } from "@/services/session.service";

export function SessionManagementCard() {
  const qc = useQueryClient();
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["sessions"],
    queryFn: sessionService.list,
  });

  const revokeMut = useMutation({
    mutationFn: sessionService.revoke,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
      toast.success("Sesi dicabut");
    },
  });

  const revokeOthersMut = useMutation({
    mutationFn: sessionService.revokeOthers,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["sessions"] });
      toast.success("Semua sesi lain dicabut");
    },
  });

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
      ) : (
        <div className="space-y-3">
          {sessions.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-3 text-sm"
            >
              <div className="flex items-center gap-3">
                {s.userAgent?.toLowerCase().includes("mobile") ? (
                  <Smartphone className="size-4 text-neutral-400" />
                ) : (
                  <Monitor className="size-4 text-neutral-400" />
                )}
                <div>
                  <p className="text-neutral-200">{s.userAgent ?? "Perangkat tidak dikenal"}</p>
                  <p className="text-xs text-neutral-500">
                    IP: {s.ipAddress ?? "-"} · Terakhir aktif:{" "}
                    {new Date(s.updatedAt).toLocaleString("id-ID")}
                  </p>
                </div>
              </div>
              <button
                onClick={() => revokeMut.mutate(s.id)}
                className="rounded-lg border border-rose-900 px-3 py-1 text-xs text-rose-400 hover:bg-rose-950/30"
              >
                Cabut
              </button>
            </div>
          ))}
          {sessions.length > 1 && (
            <button
              onClick={() => revokeOthersMut.mutate()}
              disabled={revokeOthersMut.isPending}
              className="w-full rounded-lg border border-rose-900 px-4 py-2 text-xs text-rose-400 hover:bg-rose-950/30"
            >
              Cabut Semua Sesi Lain
            </button>
          )}
        </div>
      )}
    </SettingsCard>
  );
}