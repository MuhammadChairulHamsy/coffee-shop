import {
  Wallet,
  ShoppingBag,
  Package,
  CheckCircle2,
} from "lucide-react";
import type { DashboardOverview } from "@/schemas/dashboard.schema";
import { formatRupiah } from "@/lib/order-meta";

export type DashboardCardConfig = {
  id: string;
  title: string;
  value: string;
  badge: string;
  icon: typeof Wallet;
  trend: "positive" | "negative" | "warning" | "neutral";
};

export function buildDashboardCards(
  overview?: DashboardOverview,
): DashboardCardConfig[] {
  const stats = overview?.stats;
  const sb = overview?.statusBreakdown;

  return [
    {
      id: "revenue",
      title: "Pendapatan Hari Ini",
      value: formatRupiah(stats?.todayRevenue ?? 0),
      badge: `${stats?.todayOrders ?? 0} order hari ini`,
      icon: Wallet,
      trend: "positive",
    },
    {
      id: "orders",
      title: "Order Periode Ini",
      value: `${stats?.rangeOrders ?? 0} order`,
      badge: formatRupiah(stats?.rangeRevenue ?? 0),
      icon: ShoppingBag,
      trend: "neutral",
    },
    {
      id: "pending",
      title: "Perlu Diproses",
      value: `${(sb?.pending ?? 0) + (sb?.confirmed ?? 0)}`,
      badge: "Pending & Confirmed",
      icon: Package,
      trend: "warning",
    },
    {
      id: "completed",
      title: "Selesai",
      value: `${sb?.completed ?? 0}`,
      badge: "Order selesai",
      icon: CheckCircle2,
      trend: "positive",
    },
  ];
}