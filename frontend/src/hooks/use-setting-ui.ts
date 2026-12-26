"use client";

import * as React from "react";
import type { SettingsTab } from "@/types/settings";

type UseSettingsUIProps = {
  onReset?: () => void;
  isDirty?: boolean;
};

export function useSettingsUI({
  onReset,
  isDirty = false,
}: UseSettingsUIProps = {}) {
  const [activeTab, setActiveTab] = React.useState<SettingsTab>("umum");
  const [pendingTab, setPendingTab] = React.useState<SettingsTab | null>(null);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab") as SettingsTab | null;
    if (tab) setActiveTab(tab);
  }, []);

  const handleTabClick = React.useCallback(
    (newTab: SettingsTab) => {
      if (isDirty && newTab !== activeTab) {
        setPendingTab(newTab);
        setConfirmOpen(true);
        return;
      }
      setActiveTab(newTab);
    },
    [activeTab, isDirty],
  );

  const handleConfirmSwitch = React.useCallback(() => {
    if (!pendingTab) return;
    setActiveTab(pendingTab);
    onReset?.();
    setPendingTab(null);
    setConfirmOpen(false);
  }, [pendingTab, onReset]);

  const handleCancelSwitch = React.useCallback(() => {
    setPendingTab(null);
    setConfirmOpen(false);
  }, []);

  return {
    activeTab,
    setActiveTab,
    pendingTab,
    confirmOpen,
    handleTabClick,
    handleConfirmSwitch,
    handleCancelSwitch,
  };
}