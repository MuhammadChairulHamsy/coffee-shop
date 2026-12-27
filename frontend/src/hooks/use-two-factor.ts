"use client";

import * as React from "react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { authClient } from "@/lib/auth-client";
import { useMe, userKeys } from "@/hooks/use-users";

type Step = "idle" | "password" | "qr" | "verify";
type Action = "enable" | "disable";

export function useTwoFactor() {
  const { data: me } = useMe();
  const qc = useQueryClient();

  const [isEnabled, setIsEnabled] = React.useState(false);
  const [step, setStep] = React.useState<Step>("idle");
  const [action, setAction] = React.useState<Action>("enable");
  const [password, setPassword] = React.useState("");
  const [totpURI, setTotpURI] = React.useState("");
  const [backupCodes, setBackupCodes] = React.useState<string[]>([]);
  const [code, setCode] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  // Regenerate
  const [regenerating, setRegenerating] = React.useState(false);
  const [newBackupCodes, setNewBackupCodes] = React.useState<string[]>([]);
  const [showRegenerateModal, setShowRegenerateModal] = React.useState(false);
  const [regenPassword, setRegenPassword] = React.useState("");

  React.useEffect(() => {
    if (me) setIsEnabled(Boolean(me.twoFactorEnabled));
  }, [me]);

  const toggle = (checked: boolean) => {
    setAction(checked ? "enable" : "disable");
    setPassword("");
    setStep("password");
  };

  const cancelPassword = () => {
    setStep("idle");
    setPassword("");
  };

  const submitPassword = async () => {
    if (action === "enable") {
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
    } else {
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
    }
  };

  const goToVerify = () => setStep("verify");

  const verifyTotp = async () => {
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
      window.location.href = params.get("redirect") ?? "/dashboard";
    }
  };

  const openRegenerateModal = () => setShowRegenerateModal(true);
  const closeRegenerateModal = () => {
    setShowRegenerateModal(false);
    setRegenPassword("");
  };

  const regenerateBackupCodes = async () => {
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

  return {
    // state
    isEnabled,
    step,
    action,
    password,
    totpURI,
    backupCodes,
    code,
    loading,
    regenerating,
    newBackupCodes,
    showRegenerateModal,
    regenPassword,

    // setters
    setPassword,
    setCode,
    setRegenPassword,

    // actions
    toggle,
    cancelPassword,
    submitPassword,
    goToVerify,
    verifyTotp,
    openRegenerateModal,
    closeRegenerateModal,
    regenerateBackupCodes,
  };
}