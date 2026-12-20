"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Lock, Shield, Key, Clock, LogOut } from "lucide-react";
import { SettingsCard } from "./settings-card";

export function SecuritySettings() {
  return (
    <div className="space-y-6">
      {/* Password */}
      <SettingsCard
        title="Kata Sandi Akun Admin"
        description="Perbarui password secara berkala untuk keamanan."
        icon={<Lock className="size-4" />}
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Kata Sandi Lama</Label>
            <Input
              type="password"
              placeholder="••••••••"
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Kata Sandi Baru</Label>
              <Input
                type="password"
                placeholder="••••••••"
                className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Konfirmasi Kata Sandi</Label>
              <Input
                type="password"
                placeholder="••••••••"
                className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
              />
            </div>
          </div>
          <Button size="sm" className="cursor-pointer bg-white text-black hover:bg-neutral-200">
            Perbarui Kata Sandi
          </Button>
        </div>
      </SettingsCard>

      {/* Two-Factor Auth */}
      <SettingsCard
        title="Autentikasi Dua Faktor (2FA)"
        description="Lapisan keamanan tambahan saat login."
        icon={<Shield className="size-4" />}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-neutral-200">
                Autentikasi Aplikasi
              </span>
              <span className="text-xs text-neutral-500">
                Gunakan Google Authenticator / Authy
              </span>
            </div>
            <Switch className="data-[state=checked]:bg-emerald-500" />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-neutral-200">
                Kode SMS
              </span>
              <span className="text-xs text-neutral-500">
                Kode dikirim ke nomor terdaftar
              </span>
            </div>
            <Switch className="data-[state=checked]:bg-emerald-500" />
          </div>
        </div>
      </SettingsCard>

      {/* Session */}
      <SettingsCard
        title="Manajemen Sesi & Perangkat"
        description="Kontrol perangkat yang sedang login ke akun admin."
        icon={<Key className="size-4" />}
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Batas Waktu Sesi (menit)</Label>
            <Select defaultValue="60">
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
            <Switch defaultChecked className="data-[state=checked]:bg-emerald-500" />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            <LogOut className="mr-2 size-4" /> Logout Semua Perangkat
          </Button>
        </div>
      </SettingsCard>
    </div>
  );
}