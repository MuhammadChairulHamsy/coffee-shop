import type { LucideIcon } from "lucide-react";

export type TrendDirection = "positive" | "warning" | "neutral";
export type LatestOrderStatus = "Selesai" | "Diproses" | "Siap Kirim";

export interface MenuItemProps {
  item: {
    title: string;
    url: string;
    icon: LucideIcon;
  };
}