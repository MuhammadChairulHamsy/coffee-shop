"use client";

import * as React from "react";
import type { SettingsTab } from "@/types/settings";

export function useSettingsUI() {
  const [activeTab, setActiveTab] = React.useState<SettingsTab>("umum");
 
  return {
    activeTab,
    setActiveTab,
  };
}