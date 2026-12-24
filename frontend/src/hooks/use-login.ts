"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { loginSchema, type LoginValues } from "@/schemas/auth.schema";
import { signIn } from "@/lib/auth-client";

export function useLogin() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  const [isLoading, setIsLoading] = React.useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setIsLoading(true);
      const { error } = await signIn.email({
        email: values.email,
        password: values.password,
        callbackURL: redirectTo,
      });

      if (error) {
        if (error.status === 403) {
          toast.error("Email belum terverifikasi. Cek inbox Anda.");
          return;
        }
        if (error?.status === 429) {
          toast.error("Terlalu banyak percobaan. Coba lagi dalam 1 menit.");
          return;
        }
        toast.error(error.message ?? "Email atau password salah");
        return;
      }

      toast.success("Login berhasil");
      router.push(redirectTo);
      router.refresh();
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  });

  const handleGoogleLogin = async () => {
    try {
      setIsGoogleLoading(true);
      await signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}${redirectTo}`,
      });
    } catch (error) {
      console.error("Gagal login with Google", error);
      setIsGoogleLoading(false);
    }
  };

  return {
    form,
    isLoading,
    isGoogleLoading,
    onSubmit,
    handleGoogleLogin,
  };
}
