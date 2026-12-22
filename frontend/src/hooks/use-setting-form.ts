"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { toApiError } from "@/lib/api-error";
import {
  StoreSettings,
  StoreSettingsFormInput,
  StoreSettingsFormOutput,
  storeSettingsFormSchema,
} from "@/schemas/setting.schema";
import { useSettings, useUpdateSettings } from "./use-setting";

/* ---------- DEFAULT VALUES ---------- */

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

  paymentGateways: ["midtrans", "qris"],
  allowCod: false,
  allowBankTransfer: true,

  activeCouriers: ["jne", "gosend"],
  defaultWeightG: 250,
  defaultLengthCm: 15,
  defaultWidthCm: 10,
  pickupCity: "Jakarta Selatan",
  pickupPostalCode: "12730",
  pickupAddress: "Jl. Kemang Raya No. 45",

  notifyEmailNewOrder: true,
  notifyEmailPayment: true,
  notifyEmailLowStock: true,
  notifyEmailNewReview: true,
  notifyPushUrgentOrder: true,
  notifyPushLowRating: true,
  whatsappNumber: "",

  twoFactorEnabled: false,
  sessionTimeoutMinutes: 60,
  autoLogoutEnabled: true,
};

/* ---------- Helper: settings → form values ---------- */

const toFormValues = (settings: StoreSettings): StoreSettingsFormInput => ({
  storeName: settings.storeName ?? "",
  tagline: settings.tagline ?? "",
  logoUrl: settings.logoUrl ?? "",
  email: settings.email ?? "",
  phone: settings.phone ?? "",
  address: settings.address ?? "",
  operationalHours: settings.operationalHours ?? "",
  timezone: settings.timezone,
  currency: settings.currency,
  taxPercent: settings.taxPercent,
  priceFormat: settings.priceFormat ?? "",
  onlineStore: settings.onlineStore,

  paymentGateways: settings.paymentGateways,
  allowCod: settings.allowCod,
  allowBankTransfer: settings.allowBankTransfer,

  activeCouriers: settings.activeCouriers,
  defaultWeightG: settings.defaultWeightG,
  defaultLengthCm: settings.defaultLengthCm,
  defaultWidthCm: settings.defaultWidthCm,
  pickupCity: settings.pickupCity,
  pickupPostalCode: settings.pickupPostalCode,
  pickupAddress: settings.pickupAddress,

  notifyEmailNewOrder: settings.notifyEmailNewOrder,
  notifyEmailPayment: settings.notifyEmailPayment,
  notifyEmailLowStock: settings.notifyEmailLowStock,
  notifyEmailNewReview: settings.notifyEmailNewReview,
  notifyPushUrgentOrder: settings.notifyPushUrgentOrder,
  notifyPushLowRating: settings.notifyPushLowRating,
  whatsappNumber: settings.whatsappNumber ?? "",

  twoFactorEnabled: settings.twoFactorEnabled,
  sessionTimeoutMinutes: settings.sessionTimeoutMinutes,
  autoLogoutEnabled: settings.autoLogoutEnabled,
});

/* ---------- Hook ---------- */

export function useSettingsForm() {
  const { settings, isLoading, isError, error, refetch } = useSettings();
  const updateMutation = useUpdateSettings();

  const form = useForm<StoreSettingsFormInput, any, StoreSettingsFormOutput>({
    resolver: zodResolver(storeSettingsFormSchema),
    defaultValues: DEFAULT_VALUES,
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
    refetch
  };
}
