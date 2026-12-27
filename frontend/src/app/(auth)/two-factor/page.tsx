"use client";

import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useVerifyTwoFactor } from "@/hooks/use-verify-two-factor";

export default function TwoFactorPage() {
  const twoFactor = useVerifyTwoFactor();

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-950 p-4">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
        <div className="flex flex-col items-center space-y-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10">
            <Shield className="size-6 text-emerald-400" />
          </div>
          <h1 className="text-xl font-bold text-neutral-50">
            Verifikasi Dua Faktor
          </h1>
          <p className="text-sm text-neutral-400">
            {twoFactor.useBackup
              ? "Masukkan salah satu backup code Anda"
              : "Masukkan 6 digit kode dari aplikasi authenticator"}
          </p>
        </div>

        {!twoFactor.useBackup ? (
          <form onSubmit={twoFactor.verifyTotp} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Kode 6 Digit</Label>
              <Input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={twoFactor.code}
                onChange={(e) => twoFactor.setCode(e.target.value)}
                placeholder="000000"
                className="border-neutral-800 bg-[#0A0A0A] text-center text-lg tracking-widest text-neutral-200"
                autoFocus
              />
            </div>
            <Button
              type="submit"
              disabled={twoFactor.loading || twoFactor.code.length !== 6}
              className="w-full cursor-pointer bg-white text-black hover:bg-neutral-200"
            >
              {twoFactor.loading ? "Memverifikasi..." : "Verifikasi"}
            </Button>
          </form>
        ) : (
          <form onSubmit={twoFactor.verifyBackup} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Backup Code</Label>
              <Input
                type="text"
                value={twoFactor.backupCode}
                onChange={(e) => twoFactor.setBackupCode(e.target.value)}
                placeholder="Masukkan backup code"
                className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
                autoFocus
              />
            </div>
            <Button
              type="submit"
              disabled={twoFactor.loading || !twoFactor.backupCode}
              className="w-full cursor-pointer bg-white text-black hover:bg-neutral-200"
            >
              {twoFactor.loading ? "Memverifikasi..." : "Verifikasi Backup Code"}
            </Button>
          </form>
        )}

        <div className="text-center">
          <button
            type="button"
            onClick={twoFactor.toggleUseBackup}
            className="text-xs text-neutral-400 underline hover:text-neutral-200"
          >
            {twoFactor.useBackup
              ? "Gunakan kode authenticator"
              : "Gunakan backup code"}
          </button>
        </div>
      </div>
    </div>
  );
}