"use client";

import type { UseFormReturn } from "react-hook-form";
import { CheckCircle2 } from "lucide-react";
import { SettingsCard } from "./setting-card";
import { StoreSettingsFormInput } from "@/schemas/setting.schema";


type IntegrationsCardProps = {
  form: UseFormReturn<StoreSettingsFormInput, any, any>;
};

const PAYMENT_GATEWAYS = [
  { id: "midtrans", name: "Midtrans", sub: "Payment Gateway" },
  { id: "qris", name: "QRIS", sub: "Pembayaran Instan" },
  { id: "xendit", name: "Xendit", sub: "Payment Gateway" },
] as const;

const COURIERS = [
  { id: "jne", name: "JNE", sub: "Kurir Reguler & YES" },
  { id: "gosend", name: "GoSend", sub: "Pengiriman Same-Day" },
  { id: "jnt", name: "J&T Express", sub: "Reguler & Cargo" },
  { id: "sicepat", name: "SiCepat", sub: "Reguler, BEST, Halu" },
] as const;

export function IntegrationsCard({ form }: IntegrationsCardProps) {
  const paymentGateways = form.watch("paymentGateways") ?? [];
  const activeCouriers = form.watch("activeCouriers") ?? [];

  // ✅ Gabungkan hanya yang AKTIF
  const integrations = [
    ...PAYMENT_GATEWAYS.filter((g) => paymentGateways.includes(g.id)),
    ...COURIERS.filter((c) => activeCouriers.includes(c.id)),
  ];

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

      {integrations.length === 0 ? (
        <p className="text-xs text-neutral-500">
          Belum ada integrasi aktif. Aktifkan di tab Pembayaran atau Pengiriman.
        </p>
      ) : (
        <div className="space-y-2">
          {integrations.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-neutral-800 bg-[#0A0A0A] p-2.5"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-7 items-center justify-center rounded bg-neutral-800 text-[10px] font-bold text-neutral-300">
                  {item.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-neutral-200">
                    {item.name}
                  </span>
                  <span className="text-[9px] text-neutral-500">{item.sub}</span>
                </div>
              </div>
              <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-500">
                <CheckCircle2 className="size-3" /> AKTIF
              </span>
            </div>
          ))}
        </div>
      )}
    </SettingsCard>
  );
}