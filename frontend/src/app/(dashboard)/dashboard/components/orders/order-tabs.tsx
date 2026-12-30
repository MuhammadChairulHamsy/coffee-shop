"use client";

import { ORDER_STATUS_TABS } from "@/constants/order-filter";
import type { OrderStatusTab } from "@/hooks/use-order-ui";

type Props = {
  activeTab: OrderStatusTab;
  onTabChange: (tab: OrderStatusTab) => void;
};

export function OrderTabs({ activeTab, onTabChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {ORDER_STATUS_TABS.map((tab) => {
        const isActive = activeTab === tab.value;
        return (
          <button
            key={tab.value}
            onClick={() => onTabChange(tab.value as OrderStatusTab)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              isActive
                ? "border-white bg-white text-black"
                : "border-neutral-800 bg-neutral-950 text-neutral-400 hover:bg-neutral-900"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}