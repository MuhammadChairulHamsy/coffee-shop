"use client";

import * as React from "react";
import type { SettingsTab } from "@/types/settings";

export function useSettingsUI() {
  const [activeTab, setActiveTab] = React.useState<SettingsTab>("umum");
  const [onlineStore, setOnlineStore] = React.useState(true);

  return {
    activeTab,
    setActiveTab,
    onlineStore,
    setOnlineStore,
  };
}