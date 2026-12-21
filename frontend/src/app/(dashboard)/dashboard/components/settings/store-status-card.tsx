"use client";

import type { z } from "zod";
import { UseFormReturn } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { SettingsCard } from "./settings-card";
import type { StoreSettingsFormInput } from "@/schemas/settings.schema";

type StoreStatusCardProps = {
  form: UseFormReturn<StoreSettingsFormInput, any, any>;
};
export function StoreStatusCard({ form }: StoreStatusCardProps) {
  const onlineStore = form.watch("onlineStore");

  return (
    <SettingsCard title="Status Toko">
      <div className="flex items-start justify-between">
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase text-black">
          {onlineStore ? "Online" : "Offline"}
        </span>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-neutral-400">
        Atur ketersediaan storefront untuk pelanggan. Jika dinonaktifkan, mode
        Maintenance akan muncul di halaman checkout.
      </p>
      <div className="mt-5 flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-3">
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-neutral-200">Terima Pesanan</span>
          <span className="text-[10px] text-neutral-500">Pelanggan dapat checkout</span>
        </div>
        <Switch
          checked={onlineStore}
          onCheckedChange={(checked) =>
            form.setValue("onlineStore", checked, { shouldDirty: true })
          }
          className="data-[state=checked]:bg-emerald-500"
        />
      </div>
    </SettingsCard>
  );
}