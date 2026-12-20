"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useSettingsUI } from "@/hooks/use-settings-ui";
import { SETTINGS_TABS } from "@/constants/settings-tabs";
import { GeneralSettings } from "../components/settings/general-settings";
import { PaymentSettings } from "../components/settings/payment-settings";
import { ShippingSettings } from "../components/settings/shipping-settings";
import { NotificationSettings } from "../components/settings/notification-settings";
import { SecuritySettings } from "../components/settings/security-settings";
import { StoreStatusCard } from "../components/settings/store-status-card";
import { IntegrationsCard } from "../components/settings/integrations-card";

const INTEGRATIONS = [
  { name: "Midtrans", sub: "Payment Gateway" },
  { name: "QRIS", sub: "Pembayaran Instan" },
  { name: "JNE", sub: "Kurir Reguler & YES" },
  { name: "GoSend", sub: "Pengiriman Same-Day" },
];

export default function SettingsPage() {
  const ui = useSettingsUI();

  const renderTabContent = () => {
    switch (ui.activeTab) {
      case "umum": return <GeneralSettings />;
      case "pembayaran": return <PaymentSettings />;
      case "pengiriman": return <ShippingSettings />;
      case "notifikasi": return <NotificationSettings />;
      case "keamanan": return <SecuritySettings />;
      default: return null;
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-50">Pengaturan Toko</h1>
          <p className="text-sm text-neutral-400">
            Konfigurasi profil rostery, operasional pengiriman, metode pembayaran, dan notifikasi sistem.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          <Button variant="outline" className="cursor-pointer border-neutral-800 bg-[#0A0A0A] text-neutral-300 hover:bg-neutral-800">
            Batal
          </Button>
          <Button className="cursor-pointer bg-white text-black hover:bg-neutral-200">
            Simpan Perubahan
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex w-full overflow-x-auto border-b border-neutral-800 pb-px">
        <div className="flex gap-6">
          {SETTINGS_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => ui.setActiveTab(tab.id)}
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
        {/* Kolom Kiri (2/3) */}
        <div className="space-y-6 lg:col-span-2">
          {renderTabContent()}
        </div>

        {/* Kolom Kanan (1/3) */}
        <div className="space-y-6 lg:col-span-1">
          <StoreStatusCard
            onlineStore={ui.onlineStore}
            onToggle={ui.setOnlineStore}
          />
          <IntegrationsCard integrations={INTEGRATIONS} />
        </div>
      </div>
    </div>
  );
}