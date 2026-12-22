"use client";

import type { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Truck, Package, MapPin } from "lucide-react";
import { SettingsCard } from "./setting-card";
import type{ StoreSettingsFormInput } from "@/schemas/setting.schema";


type ShippingSettingsProps = {
  form: UseFormReturn<StoreSettingsFormInput, any, any>;
};

const COURIERS = [
  { id: "jne", name: "JNE", desc: "Reguler, YES, OKE" },
  { id: "gosend", name: "GoSend", desc: "Same-Day & Instant" },
  { id: "jnt", name: "J&T Express", desc: "Reguler & Cargo" },
  { id: "sicepat", name: "SiCepat", desc: "Reguler, BEST, Halu" },
] as const;

export function ShippingSettings({ form }: ShippingSettingsProps) {
  const errors = form.formState.errors;
  const couriers = form.watch("activeCouriers") ?? [];

  const toggleCourier = (id: string, checked: boolean) => {
    const current = form.getValues("activeCouriers") ?? [];
    const next = checked
      ? [...current, id as any]
      : current.filter((c) => c !== id);
    form.setValue("activeCouriers", next, {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  return (
    <div className="space-y-6">
      {/* Kurir */}
      <SettingsCard
        title="Kurir & Layanan Pengiriman"
        description="Pilih kurir yang aktif dan atur prioritas pengiriman."
        icon={<Truck className="size-4" />}
      >
        <div className="space-y-4">
          {COURIERS.map((courier) => {
            const isActive = couriers.includes(courier.id as any);
            return (
              <div
                key={courier.id}
                className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-neutral-200">
                    {courier.name}
                  </span>
                  <span className="text-xs text-neutral-500">{courier.desc}</span>
                </div>
                <Switch
                  checked={isActive}
                  onCheckedChange={(checked) => toggleCourier(courier.id, checked)}
                  className="data-[state=checked]:bg-emerald-500"
                />
              </div>
            );
          })}
        </div>
      </SettingsCard>

      {/* Berat & Dimensi Default */}
      <SettingsCard
        title="Berat & Dimensi Default"
        description="Digunakan jika produk tidak punya data berat/dimensi."
        icon={<Package className="size-4" />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Berat Default (gram)</Label>
            <Input
              type="number"
              {...form.register("defaultWeightG")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.defaultWeightG && (
              <p className="text-xs text-rose-400">
                {errors.defaultWeightG.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Panjang (cm)</Label>
            <Input
              type="number"
              {...form.register("defaultLengthCm")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.defaultLengthCm && (
              <p className="text-xs text-rose-400">
                {errors.defaultLengthCm.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Lebar (cm)</Label>
            <Input
              type="number"
              {...form.register("defaultWidthCm")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.defaultWidthCm && (
              <p className="text-xs text-rose-400">
                {errors.defaultWidthCm.message}
              </p>
            )}
          </div>
        </div>
      </SettingsCard>

      {/* Asal Pengiriman */}
      <SettingsCard
        title="Lokasi Asal Pengiriman"
        description="Kota asal paket dikirim (mempengaruhi ongkos kirim)."
        icon={<MapPin className="size-4" />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Kota / Kabupaten</Label>
            <Input
              {...form.register("pickupCity")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.pickupCity && (
              <p className="text-xs text-rose-400">{errors.pickupCity.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Kode Pos</Label>
            <Input
              {...form.register("pickupPostalCode")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.pickupPostalCode && (
              <p className="text-xs text-rose-400">
                {errors.pickupPostalCode.message}
              </p>
            )}
          </div>
        </div>
        <div className="mt-4 space-y-1.5">
          <Label className="text-xs text-neutral-400">Alamat Pickup</Label>
          <Input
            {...form.register("pickupAddress")}
            className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
          />
          {errors.pickupAddress && (
            <p className="text-xs text-rose-400">{errors.pickupAddress.message}</p>
          )}
        </div>
      </SettingsCard>
    </div>
  );
}