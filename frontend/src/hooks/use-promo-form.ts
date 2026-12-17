"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  promoFormSchema,
  type PromoFormInput,
  type PromoFormOutput,
  type Promo,
} from "@/schemas/promo.schema";
import { useCreatePromo, useUpdatePromo } from "@/hooks/use-promo";
import { toApiError } from "@/lib/api-error";

type UsePromoFormProps = {
  open: boolean;
  promo?: Promo | null;
  onSuccess: () => void;
};

export function usePromoForm({ open, promo, onSuccess }: UsePromoFormProps) {
  const isEdit = Boolean(promo);
  const createMutation = useCreatePromo();
  const updateMutation = useUpdatePromo();

  const form = useForm<PromoFormInput, any, PromoFormOutput>({
    resolver: zodResolver(promoFormSchema),
    defaultValues: {
      code: "",
      name: "",
      type: "PERCENTAGE",
      value: 0,
      minSpend: 0,
      usageLimit: 0,
      startDate: "",
      endDate: "",
      isActive: true,
    },
  });

  // Reset form saat dialog dibuka / promo berubah
  React.useEffect(() => {
    if (open) {
      form.reset({
        code: promo?.code ?? "",
        name: promo?.name ?? "",
        type: promo?.type ?? "PERCENTAGE",
        value: promo?.value ?? 0,
        minSpend: promo?.minSpend ?? 0,
        usageLimit: promo?.usageLimit ?? 0,
        startDate: promo?.startDate
          ? new Date(promo.startDate).toISOString().split("T")[0]
          : "",
        endDate: promo?.endDate
          ? new Date(promo.endDate).toISOString().split("T")[0]
          : "",
        isActive: promo?.isActive ?? true,
      });
    }
  }, [open, promo, form]);

  const isPending = createMutation.isPending || updateMutation.isPending;

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const payload = {
        ...values,
        startDate: new Date(values.startDate).toISOString(),
        endDate: new Date(values.endDate).toISOString(),
      };

      if (isEdit && promo) {
        await updateMutation.mutateAsync({ id: promo.id, payload });
        toast.success("Promo berhasil diperbarui");
      } else {
        await createMutation.mutateAsync(payload);
        toast.success("Promo berhasil dibuat");
      }
      onSuccess();
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  });

  return { form, isEdit, isPending, onSubmit };
}