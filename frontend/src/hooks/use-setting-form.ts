"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { toApiError } from "@/lib/api-error";
import {
  StoreSettingsFormInput,
  StoreSettingsFormOutput,
  storeSettingsFormSchema,
} from "@/schemas/setting.schema";
import { useSettings, useUpdateSettings } from "./use-setting";
import { SETTINGS_DEFAULT_VALUES, toFormValues } from "@/lib/setting-form";


export function useSettingsForm() {
  const { settings, isLoading, isError, error, refetch } = useSettings();
  const updateMutation = useUpdateSettings();

  const form = useForm<StoreSettingsFormInput, any, StoreSettingsFormOutput>({
    resolver: zodResolver(storeSettingsFormSchema),
    defaultValues: SETTINGS_DEFAULT_VALUES,
    mode: "onBlur",
  });

  // Sync data API → form saat settings berhasil load
  React.useEffect(() => {
    if (settings) {
      form.reset(toFormValues(settings));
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
        whatsappNumber: values.whatsappNumber || null,
      });
      toast.success("Pengaturan berhasil disimpan");
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  });

  const handleReset = () => {
    if (settings) {
      form.reset(toFormValues(settings));
    } else {
      form.reset(SETTINGS_DEFAULT_VALUES);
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
    refetch
  };
}
