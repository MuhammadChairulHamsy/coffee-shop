"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLogin } from "@/hooks/use-login";
import { GoogleLoginButton } from "@/components/ui/google-login-button";
import { PasswordInput } from "../ui/password-input";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { form, isLoading, isGoogleLoading, onSubmit, handleGoogleLogin } =
    useLogin();
  const errors = form.formState.errors;

  return (
    <form
      onSubmit={onSubmit}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold font-playfair">
            Masuk ke akun Anda
          </h1>
          <p className="text-sm text-balance text-muted-foreground">
            Klik tombol di bawah untuk masuk ke akun Anda dengan aman
          </p>
        </div>

        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="m@example.com"
            aria-invalid={!!errors.email}
            {...form.register("email")}
          />
          {errors.email && <FieldError errors={[errors.email]} />}
        </Field>

        <Field data-invalid={!!errors.password}>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Kata Sandi</FieldLabel>
            <Link
              href="/forgot-password"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Lupa kata sandi Anda?
            </Link>
          </div>
          <PasswordInput
            id="password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
          {errors.password && <FieldError errors={[errors.password]} />}
        </Field>

        <Field>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
            {isLoading ? "Masuk..." : "Masuk"}
          </Button>
        </Field>

        <FieldSeparator>Atau lanjutkan dengan</FieldSeparator>

        <Field>
          <GoogleLoginButton
            onClick={handleGoogleLogin}
            isLoading={isGoogleLoading}
          />
          <FieldDescription className="text-center">
            Tidak punya akun?{" "}
            <Link href="/signup" className="underline underline-offset-4">
              Mendaftar
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
