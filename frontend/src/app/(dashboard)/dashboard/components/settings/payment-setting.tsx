"use client";

import type { UseFormReturn } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { CreditCard, Wallet, Banknote, QrCode } from "lucide-react";
import { SettingsCard } from "./setting-card";
import type { StoreSettingsFormInput } from "@/schemas/setting.schema";

type PaymentSettingsProps = {
  form: UseFormReturn<StoreSettingsFormInput, any, any>;
};

const PAYMENT_GATEWAYS = [
  {
    id: "midtrans",
    name: "Midtrans",
    desc: "Payment Gateway",
    icon: CreditCard,
  },
  { id: "qris", name: "QRIS", desc: "Pembayaran Instan", icon: QrCode },
  { id: "xendit", name: "Xendit", desc: "Payment Gateway", icon: Wallet },
] as const;

export function PaymentSettings({ form }: PaymentSettingsProps) {
  const gateways = form.watch("paymentGateways") ?? [];

  const toggleGateway = (id: string, checked: boolean) => {
    const current = form.getValues("paymentGateways") ?? [];
    const next = checked
      ? [...current, id as any]
      : current.filter((g) => g !== id);
    form.setValue("paymentGateways", next, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Payment Gateways */}
      <SettingsCard
        title="Payment Gateway"
        description="Pilih gerbang pembayaran yang aktif di halaman checkout."
        icon={<CreditCard className="size-4" />}
      >
        <div className="space-y-4">
          {PAYMENT_GATEWAYS.map((gateway) => {
            const Icon = gateway.icon;
            const isActive = gateways.includes(gateway.id as any);
            return (
              <div
                key={gateway.id}
                className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex size-9 items-center justify-center rounded-lg bg-neutral-800 text-neutral-300">
                    <Icon className="size-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-neutral-200">
                      {gateway.name}
                    </span>
                    <span className="text-xs text-neutral-500">
                      {gateway.desc}
                    </span>
                  </div>
                </div>
                <Switch
                  checked={isActive}
                  onCheckedChange={(checked) =>
                    toggleGateway(gateway.id, checked)
                  }
                  className="data-[state=checked]:bg-emerald-500"
                />
              </div>
            );
          })}
        </div>
      </SettingsCard>

      {/* Manual Payment Methods */}
      <SettingsCard
        title="Metode Pembayaran Manual"
        description="Opsi pembayaran di luar gateway."
        icon={<Banknote className="size-4" />}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-neutral-200">
                Cash on Delivery (COD)
              </span>
              <span className="text-xs text-neutral-500">
                Pelanggan bayar saat barang diterima
              </span>
            </div>
            <Switch
              checked={form.watch("allowCod")}
              onCheckedChange={(checked) =>
                form.setValue("allowCod", checked, { shouldDirty: true })
              }
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-neutral-200">
                Bank Transfer Manual
              </span>
              <span className="text-xs text-neutral-500">
                Transfer ke rekening toko lalu konfirmasi
              </span>
            </div>
            <Switch
              checked={form.watch("allowBankTransfer")}
              onCheckedChange={(checked) =>
                form.setValue("allowBankTransfer", checked, {
                  shouldDirty: true,
                })
              }
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}
