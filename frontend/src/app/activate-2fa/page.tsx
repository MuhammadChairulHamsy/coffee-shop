"use client";

import { useMe } from "@/hooks/use-users";
import { AlertCircle } from "lucide-react";
import { TwoFactorCard } from "../(dashboard)/dashboard/components/settings/two-factor-card";
import { Skeleton } from "@/components/ui/skeleton";
import { SettingsCard } from "../(dashboard)/dashboard/components/settings/setting-card";

export default function ActivateTwoFactorPage() {
  const { data: me, isLoading } = useMe();

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 p-6">
        <Skeleton className="h-8 w-64 bg-neutral-800" />
        <Skeleton className="h-40 w-full bg-neutral-800" />
      </div>
    );
  }

  if (!me?.hasPassword) {
    return (
      <div className="mx-auto max-w-2xl space-y-6 p-6">
        <div>
          <h1 className="text-2xl font-bold text-neutral-50">
            Aktivasi Autentikasi Dua Faktor (2FA)
          </h1>
          <p className="text-sm text-neutral-400">Toko Anda mewajibkan 2FA.</p>
        </div>
        <SettingsCard
          title="2FA Tidak Tersedia"
          description="Akun Anda login via Google."
          icon={<AlertCircle className="size-4 text-amber-400" />}
        >
          <div className="flex items-start gap-3 rounded-lg border border-amber-900/50 bg-amber-950/20 p-4">
            <AlertCircle className="mt-0.5 size-4 text-amber-400" />
            <div className="space-y-1 text-xs">
              <p className="font-medium text-amber-400">
                Akun Google tidak dapat mengaktifkan 2FA lokal Coffesy
              </p>
              <p className="text-neutral-400">
                Keamanan akun Anda dikelola oleh Google. Aktifkan 2-Step
                Verification di Google Account Anda. Untuk kembali ke dashboard,
                klik tombol di bawah.
              </p>
              <a
                href="/dashboard"
                className="mt-3 inline-block rounded-lg bg-white px-4 py-2 text-xs font-medium text-black hover:bg-neutral-200"
              >
                Kembali ke Dashboard
              </a>
            </div>
          </div>
        </SettingsCard>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-50">
          Aktivasi Autentikasi Dua Faktor (2FA)
        </h1>
        <p className="text-sm text-neutral-400">
          Toko Anda mewajibkan 2FA. Aktifkan sekarang untuk melanjutkan.
        </p>
      </div>
      <TwoFactorCard />
    </div>
  );
}
