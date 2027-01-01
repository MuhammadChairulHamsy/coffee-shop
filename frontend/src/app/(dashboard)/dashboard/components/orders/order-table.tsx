"use client";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Order } from "@/schemas/order.schema";
import type { ApiError } from "@/lib/api-error";
import { DataPagination } from "@/components/data-pagination";
import { OrderTableSkeleton } from "./order-table-skeleton";
import { OrderErrorState } from "./order-error-state";
import { OrderEmptyState } from "./order-empty-state";
import { OrderRow } from "./order-row";

type OrderTableProps = {
  orders: Order[];
  meta?: { total: number; totalPages: number };
  page: number;
  onPageChange: (page: number) => void;
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
  onRetry?: () => void;
  onDetail: (order: Order) => void;
  onPrint?: (order: Order) => void;
  onMore?: (order: Order) => void;
  onUpdateStatus?: (order: Order, status: string) => void;
  onMarkPaid?: (order: Order) => void;
  onCancelOrder?: (order: Order) => void;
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
  onPrint,
  onMore,
  onUpdateStatus,
  onMarkPaid,
  onCancelOrder,
}: OrderTableProps) {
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

          {!isLoading && !isError && orders.length === 0 && <OrderEmptyState />}

          {!isLoading &&
            !isError &&
            orders.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                onDetail={onDetail}
                onPrint={onPrint}
                onMore={onMore}
                onUpdateStatus={onUpdateStatus}
                onMarkPaid={onMarkPaid}
                onCancelOrder={onCancelOrder}
              />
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
