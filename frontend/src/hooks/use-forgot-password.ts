"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  forgotPasswordSchema,
  type ForgotPasswordValues,
} from "@/schemas/auth.schema";
import { authClient } from "@/lib/auth-client";

export function useForgotPassword() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSent, setIsSent] = React.useState(false);

  const form = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setIsLoading(true);
      const { error } = await authClient.requestPasswordReset({
        email: values.email,
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        if (error.status === 429) {
          toast.error("Terlalu banyak percobaan. Coba lagi dalam 1 menit.");
          return;
        }
        toast.error(error.message ?? "Gagal mengirim email reset");
        return;
      }

      toast.success("Email reset password telah dikirim");
      setIsSent(true);
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  });

  return { form, isLoading, isSent, onSubmit };
}
