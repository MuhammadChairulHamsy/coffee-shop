"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { resetPasswordSchema, type ResetPasswordValues } from "@/schemas/auth.schema";
import { authClient } from "@/lib/auth-client";

export function useResetPassword() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    if (!token) {
      toast.error("Token reset tidak valid. Minta link baru.");
      return;
    }

    try {
      setIsLoading(true);
      const { error } = await authClient.resetPassword({
        newPassword: values.password,
        token,
      });

      if (error) {
      if (error.status === 429) {
        toast.error("Terlalu banyak percobaan. Coba lagi dalam 1 menit.");
        return;
      }
      toast.error(error.message ?? "Gagal mereset password");
      return;
    }

      toast.success("Password berhasil direset. Silakan login.");
      router.push("/login");
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  });

  return { form, isLoading, token, onSubmit };
}