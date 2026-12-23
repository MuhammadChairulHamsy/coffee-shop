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

  /**
   * Setelah register email berhasil → arahkan ke /login
   * (user login manual dengan akun yang baru dibuat)
   */
  const redirectAfterSignup = searchParams.get("redirect") || "/login";

  /**
   * Setelah login Google dari halaman signup → arahkan ke /
   * (user sudah login via Google, tidak perlu ke /login)
   */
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
        // ✅ Setelah register, langsung login (autoSignIn) → ke redirectAfterSignup
        // Tapi kita override: signUp.email auto sign-in, lalu push ke /login
        callbackURL: undefined, // biar tidak auto-redirect, kita push manual
      });

      if (error) {
        toast.error(error.message ?? "Gagal mendaftar");
        return;
      }

      toast.success("Akun berhasil dibuat. Silakan login.");
      router.push(redirectAfterSignup);
      router.refresh();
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