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
  const redirectTo = searchParams.get("redirect") || "/login";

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

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setIsLoading(true);
      const { error } = await signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        callbackURL: redirectTo,
      });

      if (error) {
        toast.error(error.message ?? "Gagal mendaftar");
        return;
      }

      toast.success("Akun berhasil dibuat");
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