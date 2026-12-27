"use client";

import { Shield } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { SettingsCard } from "./setting-card";
import { QRCodeSVG } from "qrcode.react";
import { useTwoFactor } from "@/hooks/use-two-factor";

export function TwoFactorCardInner() {
  const tf = useTwoFactor();

  return (
    <SettingsCard
      title="Autentikasi Dua Faktor (2FA)"
      description="Lapisan keamanan tambahan saat login."
      icon={<Shield className="size-4" />}
    >
      {tf.step === "idle" && (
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
            checked={tf.isEnabled}
            onCheckedChange={tf.toggle}
            className="data-[state=checked]:bg-emerald-500"
          />
        </div>
      )}

      {tf.isEnabled && tf.step === "idle" && (
        <div className="mt-4 space-y-2">
          <button
            onClick={tf.openRegenerateModal}
            disabled={tf.regenerating}
            className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800"
          >
            {tf.regenerating ? "Memproses..." : "Regenerate Backup Codes"}
          </button>
          {tf.newBackupCodes.length > 0 && (
            <div className="rounded-lg border border-amber-900/50 bg-amber-950/20 p-3">
              <p className="text-xs font-medium text-amber-400">
                Backup codes baru:
              </p>
              <div className="mt-2 grid grid-cols-2 gap-1">
                {tf.newBackupCodes.map((c, i) => (
                  <code key={i} className="text-xs text-neutral-300">
                    {c}
                  </code>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tf.step === "password" && (
        <div className="space-y-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-sm text-neutral-300">
            {tf.action === "enable"
              ? "Masukkan password akun Anda untuk mengaktifkan 2FA"
              : "Masukkan password akun Anda untuk menonaktifkan 2FA"}
          </p>
          <input
            type="password"
            value={tf.password}
            onChange={(e) => tf.setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200"
          />
          <div className="flex gap-2">
            <button
              onClick={tf.submitPassword}
              disabled={tf.loading || !tf.password}
              className={`rounded-lg px-4 py-2 text-sm text-white disabled:opacity-50 ${
                tf.action === "enable" ? "bg-emerald-600" : "bg-rose-600"
              }`}
            >
              {tf.loading
                ? "Memproses..."
                : tf.action === "enable"
                  ? "Lanjutkan"
                  : "Nonaktifkan"}
            </button>
            <button
              onClick={tf.cancelPassword}
              className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-400"
            >
              Batal
            </button>
          </div>
        </div>
      )}

      {tf.step === "qr" && (
        <div className="space-y-4 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-sm text-neutral-300">
            Scan QR code ini dengan aplikasi authenticator (Google
            Authenticator, Authy, dll.)
          </p>
          <div className="flex justify-center rounded-lg bg-white p-4">
            <QRCodeSVG value={tf.totpURI} size={180} />
          </div>
          <div className="rounded-lg border border-amber-900/50 bg-amber-950/20 p-3">
            <p className="text-xs font-medium text-amber-400">
              Simpan backup codes ini di tempat aman:
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1">
              {tf.backupCodes.map((c, i) => (
                <code key={i} className="text-xs text-neutral-300">
                  {c}
                </code>
              ))}
            </div>
          </div>
          <button
            onClick={tf.goToVerify}
            className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white"
          >
            Sudah scan, lanjut verifikasi
          </button>
        </div>
      )}

      {tf.step === "verify" && (
        <div className="space-y-3 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4">
          <p className="text-sm text-neutral-300">
            Masukkan 6 digit kode dari aplikasi authenticator
          </p>
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={tf.code}
            onChange={(e) => tf.setCode(e.target.value.replace(/\D/g, ""))}
            placeholder="000000"
            className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-center text-lg tracking-widest text-neutral-200"
          />
          <button
            onClick={tf.verifyTotp}
            disabled={tf.loading || tf.code.length !== 6}
            className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-50"
          >
            {tf.loading ? "Memverifikasi..." : "Verifikasi & Aktifkan"}
          </button>
        </div>
      )}

      {tf.showRegenerateModal && (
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
              value={tf.regenPassword}
              onChange={(e) => tf.setRegenPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-sm text-neutral-200"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={tf.closeRegenerateModal}
                className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-400"
              >
                Batal
              </button>
              <button
                onClick={tf.regenerateBackupCodes}
                disabled={tf.regenerating || !tf.regenPassword}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white disabled:opacity-50"
              >
                {tf.regenerating ? "Memproses..." : "Konfirmasi"}
              </button>
            </div>
          </div>
        </div>
      )}
    </SettingsCard>
  );
}