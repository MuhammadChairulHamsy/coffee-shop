// frontend/components/settings/two-factor-card-inner.tsx
"use client";

import * as React from "react";
import { Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { SettingsCard } from "./setting-card";
import { authClient } from "@/lib/auth-client";
import { QRCodeSVG } from "qrcode.react";
import { useMe, userKeys } from "@/hooks/use-users";
import { useQueryClient } from "@tanstack/react-query";

export function TwoFactorCardInner() {
  const { data: me } = useMe();
  const qc = useQueryClient();

  const [isEnabled, setIsEnabled] = React.useState(false);
  const [step, setStep] = React.useState<"idle" | "password" | "qr" | "verify">(
    "idle",
  );
  const [action, setAction] = React.useState<"enable" | "disable">("enable");
  const [password, setPassword] = React.useState("");
  const [totpURI, setTotpURI] = React.useState("");
  const [backupCodes, setBackupCodes] = React.useState<string[]>([]);
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  // Regenerate backup codes
  const [regenerating, setRegenerating] = React.useState(false);
  const [newBackupCodes, setNewBackupCodes] = React.useState<string[]>([]);
  const [showRegenerateModal, setShowRegenerateModal] = React.useState(false);
  const [regenPassword, setRegenPassword] = React.useState("");

  React.useEffect(() => {
    if (me) setIsEnabled(Boolean(me.twoFactorEnabled));
  }, [me]);

  const handleToggle = (checked: boolean) => {
    setAction(checked ? "enable" : "disable");
    setPassword("");
    setStep("password");
  };

  const handlePasswordSubmit = async () => {
    if (action === "enable") await handleEnable();
    else await handleDisable();
  };

  const handleEnable = async () => {
    setLoading(true);
    const { data, error } = await authClient.twoFactor.enable({
      password,
      method: "totp",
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
    qc.invalidateQueries({ queryKey: userKeys.me() });

    if (window.location.pathname.startsWith("/activate-2fa")) {
      const params = new URLSearchParams(window.location.search);
      const redirectTo = params.get("redirect") ?? "/dashboard";
      window.location.href = redirectTo;
    }
  };

  const handleDisable = async () => {
    setLoading(true);
    const { error } = await authClient.twoFactor.disable({ password });
    setLoading(false);

    if (error) {
      toast.error(error.message ?? "Gagal menonaktifkan 2FA");
      return;
    }

    setIsEnabled(false);
    setPassword("");
    setStep("idle");
    toast.success("2FA dinonaktifkan");
    qc.invalidateQueries({ queryKey: userKeys.me() });
  };

  const handleRegenerate = async () => {
    if (!regenPassword) {
      toast.error("Password wajib diisi");
      return;
    }

    setRegenerating(true);
    const { data, error } = await authClient.twoFactor.generateBackupCodes({
      password: regenPassword,
    });
    setRegenerating(false);

    if (error) {
      toast.error(error.message ?? "Gagal regenerate backup codes");
      return;
    }
    setNewBackupCodes(data.backupCodes);
    setRegenPassword("");
    setShowRegenerateModal(false);
    toast.success("Backup codes baru dibuat");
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

      {/* Regenerate backup codes */}
      {isEnabled && step === "idle" && (
        <div className="mt-4 space-y-2">
          <button
            onClick={() => setShowRegenerateModal(true)}
            disabled={regenerating}
            className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800"
          >
            {regenerating ? "Memproses..." : "Regenerate Backup Codes"}
          </button>
          {newBackupCodes.length > 0 && (
            <div className="rounded-lg border border-amber-900/50 bg-amber-950/20 p-3">
              <p className="text-xs font-medium text-amber-400">
                Backup codes baru:
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1">
                {newBackupCodes.map((c, i) => (
                  <code key={i} className="text-xs text-neutral-300">
                    {c}
                  </code>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Langkah 1: Konfirmasi password (enable & disable) */}
      {step === "password" && (
        <div className="space-y-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-sm text-neutral-300">
            {action === "enable"
              ? "Masukkan password akun Anda untuk mengaktifkan 2FA"
              : "Masukkan password akun Anda untuk menonaktifkan 2FA"}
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
              onClick={handlePasswordSubmit}
              disabled={loading || !password}
              className={`rounded-lg px-4 py-2 text-sm text-white disabled:opacity-50 ${
                action === "enable" ? "bg-emerald-600" : "bg-rose-600"
              }`}
            >
              {loading
                ? "Memproses..."
                : action === "enable"
                  ? "Lanjutkan"
                  : "Nonaktifkan"}
            </button>
            <button
              onClick={() => {
                setStep("idle");
                setPassword("");
              }}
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
            Scan QR code ini dengan aplikasi authenticator (Google
            Authenticator, Authy, dll.)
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

      {/* Modal Regenerate Backup Codes */}
      {showRegenerateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm space-y-4 rounded-xl border border-neutral-800 bg-neutral-900 p-6">
            <h3 className="text-sm font-semibold text-neutral-100">
              Regenerate Backup Codes
            </h3>
            <p className="text-xs text-neutral-400">
              Masukkan password akun Anda. Backup codes lama akan hangus.
            </p>
            <input
              type="password"
              value={regenPassword}
              onChange={(e) => setRegenPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowRegenerateModal(false);
                  setRegenPassword("");
                }}
                className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-400"
              >
                Batal
              </button>
              <button
                onClick={handleRegenerate}
                disabled={regenerating || !regenPassword}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-50"
              >
                {regenerating ? "Memproses..." : "Konfirmasi"}
              </button>
            </div>
          </div>
        </div>
      )}
    </SettingsCard>
  );
}