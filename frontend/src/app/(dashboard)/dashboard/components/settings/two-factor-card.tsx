"use client";

import { useMe } from "@/hooks/use-users";
import { AlertCircle } from "lucide-react";
import { SettingsCard } from "./setting-card";
import { TwoFactorCardInner } from "./two-factor-card-inner";
import { Skeleton } from "@/components/ui/skeleton";

export function TwoFactorCard() {
  const { data: me, isLoading } = useMe();

  if (isLoading) {
    return (
      <SettingsCard
        title="Autentikasi Dua Faktor (2FA)"
        description="Lapisan keamanan tambahan saat login."
      >
        <Skeleton className="h-16 w-full bg-neutral-800" />
      </SettingsCard>
    );
  }

  if (!me?.hasPassword) {
    return (
      <SettingsCard
        title="Autentikasi Dua Faktor (2FA)"
        description="Lapisan keamanan tambahan saat login."
      >
        <div className="flex items-start gap-3 rounded-lg border border-amber-900/50 bg-amber-950/20 p-4">
          <AlertCircle className="mt-0.5 size-4 text-amber-400" />
          <div className="space-y-1 text-xs">
            <p className="font-medium text-amber-400">2FA Tidak Tersedia</p>
            <p className="text-neutral-400">
              Akun Google sudah dilindungi dengan 2FA dari Google. Untuk
              mengaktifkan 2FA di Coffesy, atur di Google Account Anda.
            </p>
          </div>
        </div>
      </SettingsCard>
    );
  }

  return <TwoFactorCardInner />;
}