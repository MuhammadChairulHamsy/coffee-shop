"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import type { DashboardOverview } from "@/schemas/dashboard.schema";
import {
  STATUS_LABEL,
  STATUS_STYLE,
  formatRupiah,
} from "@/lib/order-meta";

type RecentOrder =
  DashboardOverview["latestOrders"][number];

type RecentOrdersTableProps = {
  orders?: RecentOrder[];
  isLoading?: boolean;
  onDetail?: (order: RecentOrder) => void;
};

export function RecentOrdersTable({
  orders = [],
  isLoading,
  onDetail,
}: RecentOrdersTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader className="bg-muted/40">
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Pelanggan</TableHead>
            <TableHead>Produk</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <TableRow key={i}>
                {Array.from({ length: 6 }).map((__, j) => (
                  <TableCell key={j}>
                    <div className="h-4 w-full animate-pulse rounded bg-muted" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : orders.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="py-10 text-center text-sm text-muted-foreground"
              >
                Belum ada order.
              </TableCell>
            </TableRow>
          ) : (
            orders.map((o) => (
              <TableRow key={o.id}>
                <TableCell>
                  <div className="font-medium">#{o.orderNumber}</div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(o.createdAt).toLocaleDateString("id-ID")}
                  </div>
                </TableCell>

                <TableCell>{o.customerName}</TableCell>

                <TableCell className="max-w-xs truncate text-xs text-muted-foreground">
                  {o.itemsSummary || "-"}
                </TableCell>

                <TableCell className="font-semibold">
                  {formatRupiah(o.total)}
                </TableCell>

                <TableCell>
                  <Badge
                    variant="outline"
                    className={`rounded-full text-[11px] ${
                      STATUS_STYLE[o.status] ??
                      "border-neutral-700 text-neutral-300"
                    }`}
                  >
                    {STATUS_LABEL[o.status] ?? o.status}
                  </Badge>
                </TableCell>

                <TableCell className="text-right">
                  {onDetail && (
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onDetail(o)}
                      aria-label={`Lihat detail order #${o.orderNumber}`}
                    >
                      <Eye className="size-4" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}