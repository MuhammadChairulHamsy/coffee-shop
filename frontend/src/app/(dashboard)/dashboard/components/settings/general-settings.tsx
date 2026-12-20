"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Store, MapPin, CreditCard, Image as ImageIcon, UploadCloud } from "lucide-react";
import { SettingsCard } from "./settings-card";

export function GeneralSettings() {
  return (
    <div className="space-y-6">
      {/* Brand */}
      <SettingsCard
        title="Informasi Brand"
        description="Identitas utama yang tampil pada storefront dan invoice pelanggan."
        icon={<Store className="size-4" />}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex items-center gap-4">
              <div className="flex size-12 items-center justify-center rounded-lg border border-neutral-700 bg-neutral-800">
                <ImageIcon className="size-5 text-neutral-500" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-neutral-200">Logo Toko</span>
                <span className="text-[10px] text-neutral-500">
                  PNG, JPG, atau SVG. Maksimal 2MB (disarankan 512x512px).
                </span>
              </div>
            </div>
            <Button variant="secondary" size="sm" className="cursor-pointer bg-neutral-800 text-neutral-200 hover:bg-neutral-700">
              <UploadCloud className="mr-2 size-3.5" /> Unggah Logo
            </Button>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Nama Toko</Label>
            <Input defaultValue="Coffesy Roastery" className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Tagline</Label>
            <Input defaultValue="Artisanal Specialty Coffee & Micro-lot" className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200" />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Email Kontak</Label>
              <Input defaultValue="hello@coffesy.id" className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Nomor Telepon</Label>
              <Input defaultValue="+62 812-3456-7890" className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200" />
            </div>
          </div>
        </div>
      </SettingsCard>

      {/* Address */}
      <SettingsCard
        title="Alamat & Jam Operasional Roastery"
        description="Lokasi fisik perusahaan untuk dijadikan operasional pengambilan."
        icon={<MapPin className="size-4" />}
      >
        <div className="space-y-6">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Alamat Lengkap</Label>
            <Textarea
              defaultValue="Jl. Kemang Raya No. 45, Jakarta Selatan"
              className="min-h-20 resize-none border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Jam Operasional</Label>
              <Input defaultValue="Senin - Minggu, 08:00 - 20:00 WIB" className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Zona Waktu</Label>
              <Select defaultValue="wib">
                <SelectTrigger className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-neutral-800 bg-neutral-900">
                  <SelectItem value="wib">WIB / Asia/Jakarta (UTC+7)</SelectItem>
                  <SelectItem value="wita">WITA / Asia/Makassar (UTC+8)</SelectItem>
                  <SelectItem value="wit">WIT / Asia/Jayapura (UTC+9)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </SettingsCard>

      {/* Currency & Tax */}
      <SettingsCard
        title="Preferensi Mata Uang & Pajak"
        description="Pengaturan kalkulasi harga produk dan tarif PPN otomatis."
        icon={<CreditCard className="size-4" />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Mata Uang Default</Label>
            <Select defaultValue="idr">
              <SelectTrigger className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-neutral-800 bg-neutral-900">
                <SelectItem value="idr">IDR - Rupiah (Rp)</SelectItem>
                <SelectItem value="usd">USD - US Dollar ($)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">PPN / Pajak (%)</Label>
            <Input defaultValue="11%" className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200" />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Format Harga</Label>
            <Input defaultValue="Rp 150.000" className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200" />
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}