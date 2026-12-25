"use client";

import * as React from "react";
import { Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { SettingsCard } from "./setting-card";


export function TwoFactorCardInner() {
  const [isEnabled, setIsEnabled] = React.useState(false);

  return (
    <SettingsCard
      title="Autentikasi Dua Faktor (2FA)"
      description="Lapisan keamanan tambahan saat login."
      icon={<Shield className="size-4" />}
    >
      <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-neutral-200">
            Aktifkan 2FA
          </span>
          <span className="text-xs text-neutral-500">
            Wajibkan kode verifikasi saat login
          </span>
        </div>
        <Switch
          checked={isEnabled}
          onCheckedChange={(checked) => {
            // TODO: implementasi flow enable/disable 2FA
            setIsEnabled(checked);
            toast.info(
              checked
                ? "Fitur 2FA akan segera tersedia"
                : "2FA dinonaktifkan",
            );
          }}
          className="data-[state=checked]:bg-emerald-500"
        />
      </div>
    </SettingsCard>
  );
}