import { cn } from "@/lib/utils";
import { ORDER_TABS } from "@/constants/orders-data";

type OrderTabsProps = {
  activeTab: string;
  onTabChange: (id: string) => void;
};

export function OrderTabs({ activeTab, onTabChange }: OrderTabsProps) {
  return (
    <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto border-b border-border/40 pb-2">
      {ORDER_TABS.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors",
            activeTab === tab.id
              ? "bg-white text-black shadow-sm"
              : "text-neutral-400 hover:text-white"
          )}
        >
          {tab.label}
          <span
            className={cn(
              "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px]",
              activeTab === tab.id
                ? "bg-black text-white"
                : "bg-neutral-800 text-neutral-300"
            )}
          >
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  );
}