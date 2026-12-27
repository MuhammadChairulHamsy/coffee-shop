"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Mail, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResendVerification } from "@/hooks/use-resend-verification";

export default function VerifyEmail() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const { isResending, resend } = useResendVerification(email);

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-primary/10">
        <Mail className="size-8 text-primary" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Cek Email Anda</h1>
        <p className="max-w-md text-sm text-muted-foreground">
          Kami telah mengirim link verifikasi ke{" "}
          <span className="font-semibold text-foreground">{email}</span>.
          Klik link tersebut untuk mengaktifkan akun Anda.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Button
          variant="outline"
          onClick={resend}
          disabled={isResending || !email}
        >
          {isResending && <Loader2 className="mr-2 size-4 animate-spin" />}
          {isResending ? "Mengirim..." : "Kirim Ulang Email"}
        </Button>

        <Button variant="ghost">
          <Link href="/login">Kembali ke Login</Link>
        </Button>
      </div>
    </div>
  );
}