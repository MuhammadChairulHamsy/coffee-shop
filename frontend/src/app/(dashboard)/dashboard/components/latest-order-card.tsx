"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DashboardOverview } from "@/schemas/dashboard.schema";
import { STATUS_LABEL, STATUS_STYLE, formatRupiah } from "@/lib/order-meta";

type Props = {
  orders?: DashboardOverview["latestOrders"];
  isLoading?: boolean;
};

export function LatestOrdersCard({ orders = [], isLoading }: Props) {
  return (
    <Card className="flex flex-col justify-between rounded-2xl border-2 bg-card p-5 shadow-xs">
      <CardHeader className="p-0 pb-4 flex flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <CardTitle className="font-serif text-xl font-bold tracking-tight text-sidebar-foreground">
            Recent Orders
          </CardTitle>
        </div>
        <Link
          href="/dashboard/orders"
          className="text-xs font-semibold text-orange-700 hover:text-orange-800 transition-colors flex items-center gap-0.5"
        >
          See all &gt;
        </Link>
      </CardHeader>

      <CardContent className="p-0 space-y-1.5">
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-14 animate-pulse rounded-xl bg-muted/40" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <p className="py-6 text-center text-xs text-neutral-500">
            Belum ada order.
          </p>
        ) : (
          orders.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-xl bg-card p-3 dark:bg-muted/40 border border-border/35 transition-all hover:border-border/60"
            >
              <div className="space-y-0.5 max-w-52">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-sm text-sidebar-foreground truncate">
                    {item.customerName}
                  </span>
                  <span className="text-[11px] text-sidebar-foreground font-mono">
                    #{item.orderNumber}
                  </span>
                </div>
                <p className="text-xs text-sidebar-foreground truncate">
                  {item.itemsSummary || "-"}
                </p>
              </div>

              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="font-bold text-sm text-sidebar-foreground">
                  {formatRupiah(item.total)}
                </span>
                <Badge
                  variant="outline"
                  className={`rounded-full text-[11px] ${
                    STATUS_STYLE[item.status] ?? "border-neutral-700 text-neutral-300"
                  }`}
                >
                  {STATUS_LABEL[item.status] ?? item.status}
                </Badge>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}