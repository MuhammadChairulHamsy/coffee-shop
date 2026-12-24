"use client";

import Link from "next/link";
import { Loader2, Mail, ArrowLeft } from "lucide-react";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForgotPassword } from "@/hooks/use-forgot-password";

export function ForgotPasswordForm() {
  const { form, isLoading, isSent, onSubmit } = useForgotPassword();
  const errors = form.formState.errors;

  if (isSent) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10">
          <Mail className="size-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold">Cek Email Anda</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Jika email terdaftar, kami telah mengirim link untuk mereset password.
          Cek inbox (atau folder spam) dan klik link tersebut.
        </p>
        <Link href="/login">
          <Button variant="outline" className="mt-2">
            <ArrowLeft className="mr-2 size-4" /> Kembali ke Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-1 text-center">
        <h1 className="text-2xl font-bold font-playfair">Lupa Kata Sandi?</h1>
        <p className="text-sm text-muted-foreground">
          Masukkan email Anda. Kami akan mengirim link untuk mereset password.
        </p>
      </div>

      <FieldGroup>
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

        <Field>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 size-4 animate-spin" />}
            {isLoading ? "Mengirim..." : "Kirim Link Reset"}
          </Button>

          <FieldDescription className="text-center">
            Ingat kata sandi?{" "}
            <Link href="/login" className="underline underline-offset-4">
              Masuk
            </Link>
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}