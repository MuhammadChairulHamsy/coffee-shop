"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { z } from "zod";
import {
  StoreSettingsFormInput,
  StoreSettingsFormOutput,
  storeSettingsFormSchema,
} from "@/schemas/settings.schema";
import { useSettings, useUpdateSettings } from "@/hooks/use-settings";
import { toApiError } from "@/lib/api-error";

// ✅ Pisahkan input & output

const DEFAULT_VALUES: StoreSettingsFormInput = {
  storeName: "",
  tagline: "",
  logoUrl: "",
  email: "",
  phone: "",
  address: "",
  operationalHours: "",
  timezone: "wib",
  currency: "idr",
  taxPercent: 11,
  priceFormat: "",
  onlineStore: true,
};

export function useSettingsForm() {
  const { settings, isLoading, isError, error } = useSettings();
  const updateMutation = useUpdateSettings();

  const form = useForm<StoreSettingsFormInput, any, StoreSettingsFormOutput>({
    resolver: zodResolver(storeSettingsFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onBlur",
  });

  React.useEffect(() => {
    if (settings) {
      form.reset({
        storeName: settings.storeName ?? "",
        tagline: settings.tagline ?? "",
        logoUrl: settings.logoUrl ?? "",
        email: settings.email ?? "",
        phone: settings.phone ?? "",
        address: settings.address ?? "",
        operationalHours: settings.operationalHours ?? "",
        timezone: settings.timezone as any,
        currency: settings.currency as any,
        taxPercent: settings.taxPercent ?? 11,
        priceFormat: settings.priceFormat ?? "",
        onlineStore: settings.onlineStore ?? true,
      });
    }
  }, [settings, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      await updateMutation.mutateAsync({
        ...values,
        tagline: values.tagline || null,
        logoUrl: values.logoUrl || null,
        operationalHours: values.operationalHours || null,
        priceFormat: values.priceFormat || null,
      });
      toast.success("Pengaturan berhasil disimpan");
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  });

  const handleReset = () => {
    if (settings) {
      form.reset({
        storeName: settings.storeName ?? "",
        tagline: settings.tagline ?? "",
        logoUrl: settings.logoUrl ?? "",
        email: settings.email ?? "",
        phone: settings.phone ?? "",
        address: settings.address ?? "",
        operationalHours: settings.operationalHours ?? "",
        timezone: settings.timezone as any,
        currency: settings.currency as any,
        taxPercent: settings.taxPercent ?? 11,
        priceFormat: settings.priceFormat ?? "",
        onlineStore: settings.onlineStore ?? true,
      });
    } else {
      form.reset(DEFAULT_VALUES);
    }
  };

  return {
    form,
    isLoading,
    isError,
    error,
    isPending: updateMutation.isPending,
    isDirty: form.formState.isDirty,
    onSubmit,
    handleReset,
  };
}
