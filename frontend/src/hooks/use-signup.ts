"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { signupSchema, type SignupValues } from "@/schemas/auth.schema";
import { signIn, signUp } from "@/lib/auth-client";

export function useSignup() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const redirectAfterSignup = searchParams.get("redirect") || "/verify-email";
  const redirectAfterGoogle = searchParams.get("redirect") || "/";

  const [isLoading, setIsLoading] = React.useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = React.useState(false);

  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // ✅ Email/password register → redirect ke /login
  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setIsLoading(true);
      const { error } = await signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
      });

     if (error) {
      if (error.status === 429) {
        toast.error("Terlalu banyak percobaan registrasi. Coba lagi dalam 1 menit.");
        return;
      }
      toast.error(error.message ?? "Gagal mendaftar");
      return;
    }

      toast.success("Akun dibuat! Cek email Anda untuk verifikasi.");
      router.push(
        `${redirectAfterSignup}?email=${encodeURIComponent(values.email)}`,
      );
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  });

  // ✅ Google OAuth login → redirect ke /
  const handleGoogleLogin = async () => {
    try {
      setIsGoogleLoading(true);
      await signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}${redirectAfterGoogle}`,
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
