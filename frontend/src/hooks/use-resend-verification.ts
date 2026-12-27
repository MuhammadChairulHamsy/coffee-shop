"use client";

import * as React from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export function useResendVerification(email: string) {
  const [isResending, setIsResending] = React.useState(false);

  const resend = async () => {
    if (!email) {
      toast.error("Email tidak ditemukan");
      return;
    }

    try {
      setIsResending(true);
      const { error } = await authClient.sendVerificationEmail({
        email,
        callbackURL: "/dashboard",
      });
      if (error) {
        toast.error(error.message ?? "Gagal mengirim ulang");
        return;
      }
      toast.success("Email verifikasi telah dikirim ulang");
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setIsResending(false);
    }
  };

  return { isResending, resend };
}