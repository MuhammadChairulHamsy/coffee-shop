"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { changePasswordSchema, ChangePasswordValues } from "@/schemas/user.schema";
import { SettingsCard } from "./setting-card";


export function ChangePasswordFormInner() {
  const [isPending, setIsPending] = React.useState(false);

  const form = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      setIsPending(true);
      const { error } = await authClient.changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        revokeOtherSessions: true,
      });
      if (error) {
        toast.error(error.message ?? "Gagal mengganti password");
        return;
      }
      toast.success("Password berhasil diganti");
      form.reset();
    } catch {
      toast.error("Terjadi kesalahan");
    } finally {
      setIsPending(false);
    }
  });

  const errors = form.formState.errors;

  return (
    <SettingsCard
      title="Kata Sandi Akun Admin"
      description="Perbarui password secara berkala untuk keamanan."
    >
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label className="text-xs text-neutral-400">Password Lama</Label>
          <Input
            type="password"
            {...form.register("currentPassword")}
            className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
          />
          {errors.currentPassword && (
            <p className="text-xs text-rose-400">
              {errors.currentPassword.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">Password Baru</Label>
            <Input
              type="password"
              {...form.register("newPassword")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.newPassword && (
              <p className="text-xs text-rose-400">
                {errors.newPassword.message}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-neutral-400">
              Konfirmasi Password
            </Label>
            <Input
              type="password"
              {...form.register("confirmPassword")}
              className="border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200"
            />
            {errors.confirmPassword && (
              <p className="text-xs text-rose-400">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          size="sm"
          disabled={isPending}
          className="cursor-pointer bg-white text-black hover:bg-neutral-200"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" /> Menyimpan...
            </>
          ) : (
            "Perbarui Password"
          )}
        </Button>
      </form>
    </SettingsCard>
  );
}