"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Truck, Package, MapPin } from "lucide-react";
import { SettingsCard } from "./settings-card";

export function ShippingSettings() {
  return (
    <div className="space-y-6">
      {/* Kurir Default */}
      <SettingsCard
        title="Kurir & Layanan Pengiriman"
        description="Pilih kurir yang aktif dan atur prioritas pengiriman."
        icon={<Truck className="size-4" />}
      >
        <div className="space-y-4">
          {[
            { id: "jne", name: "JNE", desc: "Reguler, YES, OKE" },
            { id: "gosend", name: "GoSend", desc: "Same-Day & Instant" },
            { id: "jnt", name: "J&T Express", desc: "Reguler & Cargo" },
            { id: "sicepat", name: "SiCepat", desc: "Reguler, BEST, Halu" },
          ].map((courier) => (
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
              <Switch defaultChecked className="data-[state=checked]:bg-emerald-500" />
            </div>
          ))}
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
              defaultValue="250"
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Panjang (cm)</Label>
            <Input
              type="number"
              defaultValue="15"
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Lebar (cm)</Label>
            <Input
              type="number"
              defaultValue="10"
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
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
              defaultValue="Jakarta Selatan"
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Kode Pos</Label>
            <Input
              defaultValue="12730"
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>
        </div>
        <div className="mt-4 space-y-1.5">
          <Label className="text-xs text-neutral-400">Alamat Pickup</Label>
          <Input
            defaultValue="Jl. Kemang Raya No. 45, Jakarta Selatan"
            className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
          />
        </div>
      </SettingsCard>
    </div>
  );
}