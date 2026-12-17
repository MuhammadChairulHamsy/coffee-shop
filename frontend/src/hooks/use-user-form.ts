"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useCreateUser, useUpdateUser } from "@/hooks/use-users";
import { toApiError } from "@/lib/api-error";
import type { User } from "@/schemas/user.schema";

/* ---------- SCHEMA FORM ---------- */
const formSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter"),
  email: z.string().trim().email("Format email tidak valid"),
  role: z.enum(["admin", "staff", "user"]),
  status: z.enum(["active", "pending", "inactive"]),
});

export type UserFormValues = z.infer<typeof formSchema>;

type UseUserFormProps = {
  open: boolean;
  user?: User | null;
  onSuccess: () => void;
};

export function useUserForm({ open, user, onSuccess }: UseUserFormProps) {
  const isEdit = Boolean(user);
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();

  const form = useForm<UserFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "user",
      status: "active",
    },
  });

  // Isi form otomatis jika mode edit
  React.useEffect(() => {
    if (open) {
      form.reset({
        name: user?.name ?? "",
        email: user?.email ?? "",
        role: (user?.role as any) ?? "user",
        status: (user?.status as any) ?? "active",
      });
    }
  }, [open, user, form]);

  const isPending = createMutation.isPending || updateMutation.isPending;

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      if (isEdit && user) {
        await updateMutation.mutateAsync({
          id: user.id,
          payload: {
            name: values.name,
            role: values.role,
            status: values.status,
            emailVerified: values.status === "active",
          },
        });
        toast.success("Data pengguna berhasil diperbarui");
      } else {
        await createMutation.mutateAsync({
          ...values,
          emailVerified: values.status === "active",
        });
        toast.success("Pengguna berhasil ditambahkan");
      }
      onSuccess();
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  });

  return { form, isEdit, isPending, onSubmit };
}