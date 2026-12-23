"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const [isResending, setIsResending] = React.useState(false);

  const handleResend = async () => {
    if (!email) {
      toast.error("Email tidak ditemukan");
      return;
    }
    try {
      setIsResending(true);
      const { error } = await authClient.sendVerificationEmail({
        email,
        callbackURL: "/dashboard",
      });
      if (error) {
        toast.error(error.message ?? "Gagal mengirim ulang");
        return;
      }
      toast.success("Email verifikasi telah dikirim ulang");
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setIsResending(false);
    }
  };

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
          onClick={handleResend}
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