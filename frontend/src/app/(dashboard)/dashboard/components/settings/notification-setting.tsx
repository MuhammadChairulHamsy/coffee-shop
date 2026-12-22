"use client";

import type { UseFormReturn } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, MessageSquare, Smartphone } from "lucide-react";
import { SettingsCard } from "./setting-card";
import type { StoreSettingsFormInput } from "@/schemas/setting.schema";

type NotificationSettingsProps = {
  form: UseFormReturn<StoreSettingsFormInput, any, any>;
};

const EMAIL_NOTIFICATIONS = [
  {
    key: "notifyEmailNewOrder",
    label: "Pesanan Baru",
    desc: "Setiap ada pesanan masuk",
  },
  {
    key: "notifyEmailPayment",
    label: "Pembayaran Berhasil",
    desc: "Konfirmasi pembayaran pelanggan",
  },
  {
    key: "notifyEmailLowStock",
    label: "Stok Menipis",
    desc: "Jika stok produk < 10",
  },
  {
    key: "notifyEmailNewReview",
    label: "Ulasan Baru",
    desc: "Pelanggan menulis ulasan",
  },
] as const;

export function NotificationSettings({ form }: NotificationSettingsProps) {
  return (
    <div className="space-y-6">
      {/* Email Notifications */}
      <SettingsCard
        title="Notifikasi Email"
        description="Email yang dikirim ke alamat tim toko."
        icon={<Mail className="size-4" />}
      >
        <div className="space-y-4">
          {EMAIL_NOTIFICATIONS.map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4"
            >
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-neutral-200">
                  {item.label}
                </span>
                <span className="text-xs text-neutral-500">{item.desc}</span>
              </div>
              <Switch
                checked={form.watch(item.key)}
                onCheckedChange={(checked) =>
                  form.setValue(item.key, checked, { shouldDirty: true })
                }
                className="data-[state=checked]:bg-emerald-500"
              />
            </div>
          ))}
        </div>
      </SettingsCard>

      {/* Push Notifications */}
      <SettingsCard
        title="Notifikasi Push (Aplikasi Mobile)"
        description="Notifikasi real-time ke perangkat admin."
        icon={<Smartphone className="size-4" />}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-neutral-200">
                Pesanan Mendesak
              </span>
              <span className="text-xs text-neutral-500">
                Pesanan dengan status Pending lebih dari 1 jam
              </span>
            </div>
            <Switch
              checked={form.watch("notifyPushUrgentOrder")}
              onCheckedChange={(checked) =>
                form.setValue("notifyPushUrgentOrder", checked, {
                  shouldDirty: true,
                })
              }
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-neutral-200">
                Ulasan Rating Rendah
              </span>
              <span className="text-xs text-neutral-500">
                Ulasan dengan rating di bawah 3
              </span>
            </div>
            <Switch
              checked={form.watch("notifyPushLowRating")}
              onCheckedChange={(checked) =>
                form.setValue("notifyPushLowRating", checked, {
                  shouldDirty: true,
                })
              }
              className="data-[state=checked]:bg-emerald-500"
            />
          </div>
        </div>
      </SettingsCard>

      {/* WhatsApp */}
      <SettingsCard
        title="Notifikasi WhatsApp"
        description="Kirim notifikasi ke nomor WhatsApp admin."
        icon={<MessageSquare className="size-4" />}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">
              Nomor WhatsApp Admin
            </Label>
            <div className="flex gap-2">
              <Select defaultValue="+62">
                <SelectTrigger className="w-24 border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-neutral-800 bg-neutral-900">
                  <SelectItem value="+62">+62</SelectItem>
                  <SelectItem value="+65">+65</SelectItem>
                  <SelectItem value="+60">+60</SelectItem>
                </SelectContent>
              </Select>
              <input
                type="tel"
                {...form.register("whatsappNumber")}
                placeholder="812-3456-7890"
                className="flex-1 rounded-md border border-neutral-800 bg-[#0A0A0A] px-3 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </SettingsCard>
    </div>
  );
}
