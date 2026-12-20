import { CheckCircle2 } from "lucide-react";
import { SettingsCard } from "./settings-card";
import type { IntegrationsCardProps } from "@/types/settings";

export function IntegrationsCard({ integrations }: IntegrationsCardProps) {
  return (
    <SettingsCard
      title="Integrasi Aktif"
      action={
        <span className="text-[10px] font-medium text-neutral-500">
          {integrations.length} terhubung
        </span>
      }
    >
      <p className="mb-4 text-xs text-neutral-400">
        Gerbang pembayaran dan layanan pengiriman yang aktif di halaman checkout.
      </p>
      <div className="space-y-2">
        {integrations.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-lg border border-neutral-800 bg-[#0A0A0A] p-2.5"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-7 items-center justify-center rounded bg-neutral-800 text-[10px] font-bold text-neutral-300">
                {item.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-neutral-200">{item.name}</span>
                <span className="text-[9px] text-neutral-500">{item.sub}</span>
              </div>
            </div>
            <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-500">
              <CheckCircle2 className="size-3" /> AKTIF
            </span>
          </div>
        ))}
      </div>
    </SettingsCard>
  );
}