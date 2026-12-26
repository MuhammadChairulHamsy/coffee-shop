// two-factor-card-inner.tsx
"use client";

import * as React from "react";
import { Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { SettingsCard } from "./setting-card";
import { authClient } from "@/lib/auth-client";
import { QRCodeSVG } from "qrcode.react";
import { useMe } from "@/hooks/use-users";

export function TwoFactorCardInner() {
   const { data: me } = useMe();
  const [isEnabled, setIsEnabled] = React.useState(false);
  const [step, setStep] = React.useState<"idle" | "password" | "qr" | "verify">("idle");
  const [password, setPassword] = React.useState("");
  const [totpURI, setTotpURI] = React.useState("");
  const [backupCodes, setBackupCodes] = React.useState<string[]>([]);
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);

   React.useEffect(() => {
    if (me) {
      setIsEnabled(Boolean(me.twoFactorEnabled));
    }
  }, [me]);

  // Langkah 1: Klik switch → minta password
  const handleToggle = (checked: boolean) => {
    if (checked) {
      setStep("password");
    } else {
      // Alur disable: panggil twoFactor.disable
      handleDisable();
    }
  };

  // Langkah 2: Kirim password, dapatkan totpURI + backupCodes
  const handleEnable = async () => {
    setLoading(true);
    const { data, error } = await authClient.twoFactor.enable({
      password,
      method: "totp"
    });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Gagal mengaktifkan 2FA");
      return;
    }

  if (data && data.method === "totp") {
      setTotpURI(data.totpURI);
      setBackupCodes(data.backupCodes);
      setStep("qr");
    }
  };

  // Langkah 3: Setelah pengguna scan QR code, verifikasi kode TOTP pertama
  const handleVerify = async () => {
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

    toast.success("2FA berhasil diaktifkan");
    setIsEnabled(true);
    setStep("idle");
    setPassword("");
    setTotpURI("");
    setBackupCodes([]);
    setCode("");
  };

  // Disable 2FA
  const handleDisable = async () => {
    const { error } = await authClient.twoFactor.disable({
      password, // perlu password
    });
    if (error) {
      toast.error(error.message ?? "Gagal menonaktifkan 2FA");
      return;
    }
    setIsEnabled(false);
    toast.success("2FA dinonaktifkan");
  };

  return (
    <SettingsCard
      title="Autentikasi Dua Faktor (2FA)"
      description="Lapisan keamanan tambahan saat login."
      icon={<Shield className="size-4" />}
    >
      {/* Tampilan switch utama */}
      {step === "idle" && (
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
            onCheckedChange={handleToggle}
            className="data-[state=checked]:bg-emerald-500"
          />
        </div>
      )}

      {/* Langkah 1: Konfirmasi password */}
      {step === "password" && (
        <div className="space-y-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-sm text-neutral-300">
            Masukkan password akun Anda untuk melanjutkan
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200"
          />
          <div className="flex gap-2">
            <button
              onClick={handleEnable}
              disabled={loading || !password}
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-50"
            >
              {loading ? "Memproses..." : "Lanjutkan"}
            </button>
            <button
              onClick={() => setStep("idle")}
              className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-400"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {/* Langkah 2: Scan QR code */}
      {step === "qr" && (
        <div className="space-y-4 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-sm text-neutral-300">
            Scan QR code ini dengan aplikasi authenticator (Google Authenticator, Authy, dll.)
          </p>
          <div className="flex justify-center rounded-lg bg-white p-4">
            <QRCodeSVG value={totpURI} size={180} />
          </div>
          <div className="rounded-lg border border-amber-900/50 bg-amber-950/20 p-3">
            <p className="text-xs font-medium text-amber-400">
              Simpan backup codes ini di tempat aman:
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              {backupCodes.map((c, i) => (
                <code key={i} className="text-xs text-neutral-300">
                  {c}
                </code>
              ))}
            </div>
          </div>
          <button
            onClick={() => setStep("verify")}
            className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white"
          >
            Sudah scan, lanjut verifikasi
          </button>
        </div>
      )}

      {/* Langkah 3: Verifikasi kode TOTP pertama */}
      {step === "verify" && (
        <div className="space-y-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-sm text-neutral-300">
            Masukkan 6 digit kode dari aplikasi authenticator
          </p>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            placeholder="000000"
            className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-center text-lg tracking-widest text-neutral-200"
          />
          <button
            onClick={handleVerify}
            disabled={loading || code.length !== 6}
            className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            {loading ? "Memverifikasi..." : "Verifikasi & Aktifkan"}
          </button>
        </div>
      )}
    </SettingsCard>
  );
}