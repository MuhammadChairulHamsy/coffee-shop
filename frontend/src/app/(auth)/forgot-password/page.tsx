import { Suspense } from "react";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-svh items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <Suspense fallback={<div className="text-sm text-neutral-400">Memuat...</div>}>
          <ForgotPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}