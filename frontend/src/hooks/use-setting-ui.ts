"use client";

import * as React from "react";
import type { SettingsTab } from "@/types/settings";
import { useSearchParams } from "next/navigation";

type UseSettingsUIProps = {
  onReset?: () => void;
  isDirty?: boolean;
};

export function useSettingsUI({
  onReset,
  isDirty = false,
}: UseSettingsUIProps = {}) {
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get("tab") ?? "umum") as SettingsTab;

  const [activeTab, setActiveTab] = React.useState<SettingsTab>(initialTab);
  const [pendingTab, setPendingTab] = React.useState<SettingsTab | null>(null);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  React.useEffect(() => {
    const tab = searchParams.get("tab") as SettingsTab | null;
    if (tab && tab !== activeTab) {
      setActiveTab(tab);
    }
  }, [searchParams]);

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
    initialTab,
    handleTabClick,
    handleConfirmSwitch,
    handleCancelSwitch,
  };
}