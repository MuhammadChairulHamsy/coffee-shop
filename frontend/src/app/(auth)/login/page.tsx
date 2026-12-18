"use client";

import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { Coffee } from "lucide-react";
import Image from "next/image";

const LoginPage = () => {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Coffee className="size-4" />
            </div>
            Coffesy.
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            {/* ✅ Bungkus LoginForm dengan Suspense */}
            <Suspense fallback={<div className="text-sm text-muted-foreground">Memuat...</div>}>
              <LoginForm />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="border-l-2 relative hidden bg-background lg:block">
        <Image
          src="/image/Sign-in.webp"
          unoptimized
          priority
          width={400}
          height={400}
          alt="Hero Coffee"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </div>
    </div>
  );
};

export default LoginPage;