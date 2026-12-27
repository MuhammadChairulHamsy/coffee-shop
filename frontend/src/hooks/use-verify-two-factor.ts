"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export function useVerifyTwoFactor() {
  const router = useRouter();
  const [code, setCode] = React.useState("");
  const [backupCode, setBackupCode] = React.useState("");
  const [useBackup, setUseBackup] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const toggleUseBackup = () => setUseBackup((v) => !v);

  const onCodeChange = (value: string) => {
    setCode(value.replace(/\D/g, ""));
  };

  const verifyTotp = async (e: React.FormEvent) => {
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

  const verifyBackup = async (e: React.FormEvent) => {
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

  return {
    code,
    setCode: onCodeChange,
    backupCode,
    setBackupCode,
    useBackup,
    toggleUseBackup,
    loading,
    verifyTotp,
    verifyBackup,
  };
}