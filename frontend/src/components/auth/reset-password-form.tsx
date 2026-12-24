"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2, AlertCircle } from "lucide-react";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { useResetPassword } from "@/hooks/use-reset-password";

export function ResetPasswordForm() {
  const { form, isLoading, token, onSubmit } = useResetPassword();
  const errors = form.formState.errors;

  // Jika tidak ada token di URL → error
  if (!token) {
    return (
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-rose-500/10">
          <AlertCircle className="size-6 text-rose-400" />
        </div>
        <h1 className="text-xl font-bold">Link Tidak Valid</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Link reset password tidak valid atau sudah kedaluwarsa. Silakan minta
          link baru.
        </p>
        <Link href="/forgot-password">
          <Button variant="outline" className="mt-2">
            Minta Link Baru
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold font-playfair">Reset Password</h1>
        <p className="text-sm text-muted-foreground">
          Masukkan password baru untuk akun Anda.
        </p>
      </div>

      <FieldGroup>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">Password Baru</FieldLabel>
          <PasswordInput
            id="password"
            aria-invalid={!!errors.password}
            {...form.register("password")}
          />
          {errors.password && <FieldError errors={[errors.password]} />}
        </Field>

        <Field data-invalid={!!errors.confirmPassword}>
          <FieldLabel htmlFor="confirm-password">Konfirmasi Password</FieldLabel>
          <PasswordInput
            id="confirm-password"
            aria-invalid={!!errors.confirmPassword}
            {...form.register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <FieldError errors={[errors.confirmPassword]} />
          )}
        </Field>

        <Field>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
            {isLoading ? "Menyimpan..." : "Reset Password"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}