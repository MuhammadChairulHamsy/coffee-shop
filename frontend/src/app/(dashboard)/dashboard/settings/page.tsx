"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useSettingsUI } from "@/hooks/use-setting-ui";
import { SETTINGS_TABS } from "@/constants/settings-tabs";
import { GeneralSettings } from "../components/settings/general-setting";
import { PaymentSettings } from "../components/settings/payment-setting";
import { ShippingSettings } from "../components/settings/shipping-setting";
import { NotificationSettings } from "../components/settings/notification-setting";
import { SecuritySettings } from "../components/settings/security-setting";
import { StoreStatusCard } from "../components/settings/store-status-card";
import { IntegrationsCard } from "../components/settings/integrations-card";
import { SettingTabConfirmDialog } from "../components/settings/setting-tab-confirm-dialog";
import { useSettingsForm } from "@/hooks/use-setting-form";
import { Loader2 } from "lucide-react";
import { useUnsavedChangesWarning } from "@/hooks/use-unsaved-changes";

export default function SettingsPage() {
  const {
    form,
    isLoading,
    isError,
    error,
    isPending,
    isDirty,
    onSubmit,
    handleReset,
  } = useSettingsForm();

  const ui = useSettingsUI({ onReset: handleReset, isDirty });

  // ✅ Warning browser saat tutup tab / refresh
  useUnsavedChangesWarning(isDirty);

  const renderTabContent = () => {
    switch (ui.activeTab) {
      case "umum": return <GeneralSettings form={form} />;
      case "pembayaran": return <PaymentSettings form={form} />;
      case "pengiriman": return <ShippingSettings form={form} />;
      case "notifikasi": return <NotificationSettings form={form} />;
      case "keamanan": return <SecuritySettings form={form} />;
      default: return null;
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center text-neutral-400">
        <Loader2 className="mr-2 size-4 animate-spin" /> Memuat pengaturan...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-2 text-rose-400">
        <p className="text-sm font-medium">Gagal memuat pengaturan</p>
        <p className="text-xs text-neutral-500">{error?.message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-50">
            Pengaturan Toko
          </h1>
          <p className="text-sm text-neutral-400">
            Konfigurasi profil rostery, operasional pengiriman, metode pembayaran, dan notifikasi sistem.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            disabled={!isDirty || isPending}
            className="cursor-pointer border-neutral-800 bg-[#0A0A0A] text-neutral-300 hover:bg-neutral-800"
          >
            Batal
          </Button>
          <Button
            type="button"
            onClick={onSubmit}
            disabled={!isDirty || isPending}
            className="cursor-pointer bg-white text-black hover:bg-neutral-200"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" /> Menyimpan...
              </>
            ) : (
              "Simpan Perubahan"
            )}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex w-full overflow-x-auto border-b border-neutral-800 pb-px">
        <div className="flex gap-6">
          {SETTINGS_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => ui.handleTabClick(tab.id)}
              className={`whitespace-nowrap pb-3 text-sm font-medium transition-colors ${
                ui.activeTab === tab.id
                  ? "border-b-2 border-white text-white"
                  : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {renderTabContent()}
        </div>
        <div className="space-y-6 lg:col-span-1">
          <StoreStatusCard form={form} />
          <IntegrationsCard form={form} />
        </div>
      </div>

      <SettingTabConfirmDialog
        open={ui.confirmOpen}
        onOpenChange={ui.handleCancelSwitch}
        onConfirm={ui.handleConfirmSwitch}
        onCancel={ui.handleCancelSwitch}
        isPending={isPending}
      />
    </div>
  );
}