"use client";

import type { z } from "zod";
import { UseFormReturn } from "react-hook-form";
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
import type { StoreSettingsFormInput } from "@/schemas/settings.schema";

type GeneralSettingsProps = {
  form: UseFormReturn<StoreSettingsFormInput, any, any>;
};
export function GeneralSettings({ form }: GeneralSettingsProps) {
  const errors = form.formState.errors;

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
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="cursor-pointer bg-neutral-800 text-neutral-200 hover:bg-neutral-700"
            >
              <UploadCloud className="mr-2 size-3.5" /> Unggah Logo
            </Button>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Nama Toko</Label>
            <Input
              {...form.register("storeName")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.storeName && (
              <p className="text-xs text-rose-400">{errors.storeName.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Tagline</Label>
            <Input
              {...form.register("tagline")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Email Kontak</Label>
              <Input
                {...form.register("email")}
                className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
              />
              {errors.email && (
                <p className="text-xs text-rose-400">{errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Nomor Telepon</Label>
              <Input
                {...form.register("phone")}
                className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
              />
              {errors.phone && (
                <p className="text-xs text-rose-400">{errors.phone.message}</p>
              )}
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
              {...form.register("address")}
              className="min-h-20 resize-none border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.address && (
              <p className="text-xs text-rose-400">{errors.address.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Jam Operasional</Label>
              <Input
                {...form.register("operationalHours")}
                className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Zona Waktu</Label>
              <Select
                value={form.watch("timezone")}
                onValueChange={(value) =>
                  form.setValue("timezone", value as "wib" | "wita" | "wit", {
                    shouldValidate: true,
                  })
                }
              >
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
            <Select
              value={form.watch("currency")}
              onValueChange={(value) =>
                form.setValue("currency", value as "idr" | "usd", {
                  shouldValidate: true,
                })
              }
            >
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
            <Input
              type="number"
              {...form.register("taxPercent")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.taxPercent && (
              <p className="text-xs text-rose-400">{errors.taxPercent.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Format Harga</Label>
            <Input
              {...form.register("priceFormat")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}