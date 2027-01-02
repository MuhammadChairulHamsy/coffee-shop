"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, ShoppingBag, Package, CheckCircle2 } from "lucide-react";
import type { DashboardOverview } from "@/schemas/dashboard.schema";
import { formatRupiah } from "@/lib/order-meta";

type Props = {
  overview?: DashboardOverview;
  isLoading?: boolean;
};

export function SectionCards({ overview, isLoading }: Props) {
  const stats = overview?.stats;

  const cards = [
    {
      id: "revenue",
      title: "Pendapatan Hari Ini",
      value: formatRupiah(stats?.todayRevenue ?? 0),
      badge: `${stats?.todayOrders ?? 0} order hari ini`,
      icon: Wallet,
      trend: "positive" as const,
    },
    {
      id: "orders",
      title: "Order Periode Ini",
      value: `${stats?.rangeOrders ?? 0} order`,
      badge: formatRupiah(stats?.rangeRevenue ?? 0),
      icon: ShoppingBag,
      trend: "neutral" as const,
    },
    {
      id: "pending",
      title: "Perlu Diproses",
      value: `${(overview?.statusBreakdown?.pending ?? 0) + (overview?.statusBreakdown?.confirmed ?? 0)}`,
      badge: "Pending & Confirmed",
      icon: Package,
      trend: "warning" as const,
    },
    {
      id: "completed",
      title: "Selesai",
      value: `${overview?.statusBreakdown?.completed ?? 0}`,
      badge: "Order selesai",
      icon: CheckCircle2,
      trend: "positive" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <Card
            key={c.id}
            className="rounded-2xl border-2 bg-card p-5 shadow-lg shadow-black/10"
          >
            <CardHeader className="gap-1 p-0">
              <CardDescription className="text-[11px] font-medium uppercase tracking-wider text-card-foreground">
                {c.title}
              </CardDescription>
              <CardTitle className="text-3xl font-bold tabular-nums text-card-foreground">
                {isLoading ? "..." : c.value}
              </CardTitle>
              <CardAction>
                <div className="flex size-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                  <Icon className="size-4" />
                </div>
              </CardAction>
            </CardHeader>
            <CardFooter className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
              <Badge
                className="rounded-full border-border text-card-foreground text-xs"
              >
                {c.badge}
              </Badge>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
