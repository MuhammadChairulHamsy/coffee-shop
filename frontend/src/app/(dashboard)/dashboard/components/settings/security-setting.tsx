"use client";

import type { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {  Key, Clock, Shield } from "lucide-react";
import { StoreSettingsFormInput } from "@/schemas/setting.schema";
import { SettingsCard } from "./setting-card";
import { ChangePasswordForm } from "./change-password-form";
import { TwoFactorCard } from "./two-factor-card";


type SecuritySettingsProps = {
  form: UseFormReturn<StoreSettingsFormInput, any, any>;
};

export function SecuritySettings({ form }: SecuritySettingsProps) {
  const errors = form.formState.errors;

  return (
    <div className="space-y-6">
      {/* Password */}
      <ChangePasswordForm />


      {/* Two-Factor Auth */}
     <TwoFactorCard />

      {/* Session */}
      <SettingsCard
        title="Manajemen Sesi & Perangkat"
        description="Kontrol perangkat yang sedang login ke akun admin."
        icon={<Key className="size-4" />}
        >
        <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-neutral-200">
              Wajibkan 2FA
            </span>
            <span className="text-xs text-neutral-500">
              Berlaku untuk semua akun staff
            </span>
          </div>
          <Switch
            checked={form.watch("enforce2FA")}
            onCheckedChange={(checked) =>
              form.setValue("enforce2FA", checked, { shouldDirty: true })
            }
            className="data-[state=checked]:bg-emerald-500"
          />
        </div>
      </SettingsCard>

      {/* Manajemen Sesi */}
       <SettingsCard
        title="Kebijakan 2FA Toko"
        description="Wajibkan seluruh staff menggunakan 2FA saat login."
        icon={<Shield className="size-4" />}
      >
        <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-neutral-200">
              Wajibkan 2FA
            </span>
            <span className="text-xs text-neutral-500">
              Berlaku untuk semua akun staff
            </span>
          </div>
          <Switch
            checked={form.watch("enforce2FA")}
            onCheckedChange={(checked) =>
              form.setValue("enforce2FA", checked, { shouldDirty: true })
            }
            className="data-[state=checked]:bg-emerald-500"
          />
        </div>
      </SettingsCard>

      {/* Manajemen Sesi */}
      <SettingsCard
        title="Manajemen Sesi & Perangkat"
        description="Kontrol perangkat yang sedang login ke akun admin."
        icon={<Key className="size-4" />}
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">
              Batas Waktu Sesi (menit)
            </Label>
            <Select
              value={String(form.watch("sessionTimeoutMinutes"))}
              onValueChange={(value) =>
                form.setValue("sessionTimeoutMinutes", Number(value), {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            >
              <SelectTrigger className="w-40 border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-neutral-800 bg-neutral-900">
                <SelectItem value="30">30 menit</SelectItem>
                <SelectItem value="60">1 jam</SelectItem>
                <SelectItem value="180">3 jam</SelectItem>
                <SelectItem value="720">12 jam</SelectItem>
              </SelectContent>
            </Select>
            {errors.sessionTimeoutMinutes && (
              <p className="text-xs text-rose-400">
                {errors.sessionTimeoutMinutes.message}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex items-center gap-3">
              <Clock className="size-4 text-neutral-400" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-neutral-200">
                  Logout Otomatis
                </span>
                <span className="text-xs text-neutral-500">
                  Logout jika tidak ada aktivitas
                </span>
              </div>
            </div>
            <Switch
              checked={form.watch("autoLogoutEnabled")}
              onCheckedChange={(checked) =>
                form.setValue("autoLogoutEnabled", checked, { shouldDirty: true })
              }
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}