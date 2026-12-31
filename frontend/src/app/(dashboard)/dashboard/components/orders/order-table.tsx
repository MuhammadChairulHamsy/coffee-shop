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
import { Eye } from "lucide-react";
import type { Order } from "@/schemas/order.schema";
import type { ApiError } from "@/lib/api-error";
import {
  CHANNEL_LABEL,
  STATUS_LABEL,
  STATUS_STYLE,
  formatRupiah,
} from "@/lib/order-meta";
import { DataPagination } from "@/components/data-pagination";
import { OrderTableSkeleton } from "./order-table-skeleton";
import { OrderErrorState } from "./order-error-state";
import { OrderEmptyState } from "./order-empty-state";

type Props = {
  orders: Order[];
  meta?: { total: number; totalPages: number };
  page: number;
  onPageChange: (page: number) => void;
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
  onRetry?: () => void;
  onDetail: (order: Order) => void;
};

export function OrderTable({
  orders,
  meta,
  page,
  onPageChange,
  isLoading,
  isError,
  error,
  onRetry,
  onDetail,
}: Props) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
      <Table>
        <TableHeader className="bg-neutral-900">
          <TableRow className="border-neutral-800 hover:bg-neutral-900">
            <TableHead className="text-[11px] uppercase text-neutral-500">
              No. Pesanan & Tanggal
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Pelanggan
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Detail Item
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Total Pembayaran
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Metode & Pengiriman
            </TableHead>
            <TableHead className="text-[11px] uppercase text-neutral-500">
              Status
            </TableHead>
            <TableHead className="text-right text-[11px] uppercase text-neutral-500">
              Aksi
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading && <OrderTableSkeleton />}

          {!isLoading && isError && error && (
            <OrderErrorState error={error} onRetry={onRetry} />
          )}

          {!isLoading && !isError && orders.length === 0 && (
            <OrderEmptyState />
          )}

          {!isLoading &&
            !isError &&
            orders.map((order) => (
              <TableRow
                key={order.id}
                className="border-neutral-800 bg-neutral-950 hover:bg-neutral-900/50"
              >
                <TableCell>
                  <div className="text-sm font-semibold text-neutral-200">
                    #{order.orderNumber}
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    {new Date(order.createdAt).toLocaleDateString("id-ID")}
                  </div>
                  <Badge variant="outline" className="mt-1 text-[10px]">
                    {CHANNEL_LABEL[order.channel] ?? order.channel}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="text-sm font-medium text-neutral-200">
                    {order.customerName}
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    {order.city} · {order.customerPhone}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {order.items.slice(0, 2).map((item) => (
                      <div key={item.id} className="text-xs text-neutral-300">
                        {item.quantity}x {item.productName}
                        {item.variant && ` · ${item.variant}`}
                      </div>
                    ))}
                    {order.items.length > 2 && (
                      <div className="text-[11px] text-neutral-500">
                        +{order.items.length - 2} item lainnya
                      </div>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm font-semibold text-neutral-200">
                    {formatRupiah(order.total)}
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    {order.paymentMethod}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-xs text-neutral-200">{order.courier}</div>
                  <div className="text-[11px] text-neutral-500">
                    {order.courierService ?? "-"}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`rounded-full text-[11px] ${
                      STATUS_STYLE[order.status] ??
                      "border-neutral-700 text-neutral-300"
                    }`}
                  >
                    {STATUS_LABEL[order.status] ?? order.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <button
                    onClick={() => onDetail(order)}
                    className="rounded-md border border-neutral-700 p-1.5 text-neutral-300 hover:bg-neutral-800"
                    aria-label="Lihat detail"
                  >
                    <Eye className="size-4" />
                  </button>
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>

      <div className="flex flex-col gap-3 border-t border-neutral-800 p-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-neutral-500">
          Menampilkan {orders.length} dari {meta?.total ?? 0} pesanan
        </span>
        <DataPagination
          currentPage={page}
          totalPages={meta?.totalPages ?? 1}
          onPageChange={onPageChange}
          className="mx-0 w-auto"
        />
      </div>
    </div>
  );
}