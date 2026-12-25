"use client";

import { useMe } from "@/hooks/use-users";
import { AlertCircle } from "lucide-react";
import { SettingsCard } from "./setting-card";
import { ChangePasswordFormInner } from "./change-password-form-inner";

export function ChangePasswordForm() {
  const { data: me, isLoading } = useMe();

  if (isLoading) {
    return (
      <SettingsCard
        title="Kata Sandi Akun Admin"
        description="Perbarui password secara berkala untuk keamanan."
      >
        <div className="h-32 animate-pulse rounded bg-neutral-900" />
      </SettingsCard>
    );
  }

  // ✅ User Google (tidak punya password)
  if (!me?.hasPassword) {
    return (
      <SettingsCard
        title="Kata Sandi Akun Admin"
        description="Perbarui password secara berkala untuk keamanan."
      >
        <div className="flex items-start gap-3 rounded-lg border border-amber-900/50 bg-amber-950/20 p-4">
          <AlertCircle className="mt-0.5 size-4 text-amber-400" />
          <div className="space-y-1 text-xs">
            <p className="font-medium text-amber-400">
              Akun Anda login via Google
            </p>
            <p className="text-neutral-400">
              Anda tidak memiliki password untuk akun ini. Untuk mengubah kata
              sandi, gunakan menu Google Account Anda.
            </p>
          </div>
        </div>
      </SettingsCard>
    );
  }

  // ✅ User email/password — tampilkan form
  return <ChangePasswordFormInner />;
}