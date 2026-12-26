"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Shield } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function TwoFactorPage() {
  const router = useRouter();
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [useBackup, setUseBackup] = React.useState(false);
  const [backupCode, setBackupCode] = React.useState("");

  const handleVerifyTotp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await authClient.twoFactor.verifyTotp({
      code,
      trustDevice: true,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Kode verifikasi salah");
      return;
    }

    toast.success("Verifikasi berhasil");
    router.push("/dashboard");
  };

  const handleVerifyBackup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await authClient.twoFactor.verifyBackupCode({
      code: backupCode,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Backup code tidak valid");
      return;
    }

    toast.success("Verifikasi berhasil");
    router.push("/dashboard");
  };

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
            {useBackup
              ? "Masukkan salah satu backup code Anda"
              : "Masukkan 6 digit kode dari aplikasi authenticator"}
          </p>
        </div>

        {!useBackup ? (
          <form onSubmit={handleVerifyTotp} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Kode 6 Digit</Label>
              <Input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
                placeholder="000000"
                className="border-neutral-800 bg-[#0A0A0A] text-center text-lg tracking-widest text-neutral-200"
                autoFocus
              />
            </div>
            <Button
              type="submit"
              disabled={loading || code.length !== 6}
              className="w-full cursor-pointer bg-white text-black hover:bg-neutral-200"
            >
              {loading ? "Memverifikasi..." : "Verifikasi"}
            </Button>
          </form>
        ) : (
          <form onSubmit={handleVerifyBackup} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Backup Code</Label>
              <Input
                type="text"
                value={backupCode}
                onChange={(e) => setBackupCode(e.target.value)}
                placeholder="Masukkan backup code"
                className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
                autoFocus
              />
            </div>
            <Button
              type="submit"
              disabled={loading || !backupCode}
              className="w-full cursor-pointer bg-white text-black hover:bg-neutral-200"
            >
              {loading ? "Memverifikasi..." : "Verifikasi Backup Code"}
            </Button>
          </form>
        )}

        <div className="text-center">
          <button
            type="button"
            onClick={() => setUseBackup((v) => !v)}
            className="text-xs text-neutral-400 underline hover:text-neutral-200"
          >
            {useBackup
              ? "Gunakan kode authenticator"
              : "Gunakan backup code"}
          </button>
        </div>
      </div>
    </div>
  );
}