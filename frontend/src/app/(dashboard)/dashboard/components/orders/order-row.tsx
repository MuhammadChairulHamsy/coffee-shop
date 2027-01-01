"use client";

import { TableCell, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Eye,
  Printer,
  MoreHorizontal,
  Loader2,
  Copy,
  CheckCircle2,
  Truck,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import type { Order } from "@/schemas/order.schema";
import {
  CHANNEL_LABEL,
  STATUS_LABEL,
  STATUS_STYLE,
  formatRupiah,
} from "@/lib/order-meta";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type OrderRowProps = {
  order: Order;
  onDetail: (order: Order) => void;
  onPrint?: (order: Order) => void;
  onMore?: (order: Order) => void;
  isPrinting?: boolean;
  onUpdateStatus?: (order: Order, status: string) => void;
  onMarkPaid?: (order: Order) => void;
  onCancelOrder?: (order: Order) => void;
};

export function OrderRow({
  order,
  onDetail,
  onPrint,
  onMore,
  isPrinting,
  onUpdateStatus,
  onMarkPaid,
  onCancelOrder,
}: OrderRowProps) {
  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} disalin`);
    } catch {
      toast.error(`Gagal menyalin ${label}`);
    }
  };

  return (
    <TableRow className="border-neutral-800 bg-neutral-950 hover:bg-neutral-900/50">
      <TableCell>
        <div className="text-sm font-semibold text-neutral-200">
          #{order.orderNumber}
        </div>
        <div className="text-[11px] text-neutral-500">
          {new Date(order.createdAt).toLocaleDateString("id-ID")}
        </div>
        <Badge variant="secondary" className="mt-1 text-[10px]">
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
            STATUS_STYLE[order.status] ?? "border-neutral-700 text-neutral-300"
          }`}
        >
          {STATUS_LABEL[order.status] ?? order.status}
        </Badge>
      </TableCell>

      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-1">
          <Button
            onClick={() => onDetail(order)}
            className="rounded-md border border-transparent p-1.5 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-800 hover:text-neutral-200"
            aria-label="Lihat detail"
          >
            <Eye className="size-4" />
          </Button>

          <Button
            onClick={() => onPrint?.(order)}
            disabled={isPrinting}
            className="rounded-md border border-transparent p-1.5 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-800 hover:text-neutral-200 disabled:opacity-50"
            aria-label="Cetak resi"
          >
            {isPrinting ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Printer className="size-4" />
            )}
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button
                className="rounded-md border border-transparent p-1.5 text-neutral-400 hover:border-neutral-700 hover:bg-neutral-800 hover:text-neutral-200"
                aria-label="Aksi lainnya"
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="border-neutral-800 bg-neutral-900 text-neutral-200"
            >
              {order.status !== "shipping" && order.status !== "completed" && (
                <DropdownMenuItem
                  onClick={() => onUpdateStatus?.(order, "shipping")}
                >
                  <Truck className="mr-2 size-3.5" /> Tandai Dikirim
                </DropdownMenuItem>
              )}

              {order.status !== "completed" && (
                <DropdownMenuItem
                  onClick={() => onUpdateStatus?.(order, "completed")}
                >
                  <CheckCircle2 className="mr-2 size-3.5" /> Tandai Selesai
                </DropdownMenuItem>
              )}

              {order.paymentStatus !== "paid" && (
                <DropdownMenuItem onClick={() => onMarkPaid?.(order)}>
                  <CheckCircle2 className="mr-2 size-3.5" /> Tandai Lunas
                </DropdownMenuItem>
              )}

              <DropdownMenuSeparator className="bg-neutral-800" />

              <DropdownMenuItem
                onClick={() => copyToClipboard(order.orderNumber, "Nomor pesanan")}
              >
                <Copy className="mr-2 size-3.5" /> Salin No. Pesanan
              </DropdownMenuItem>

              {order.trackingNumber && (
                <DropdownMenuItem
                  onClick={() =>
                    copyToClipboard(order.trackingNumber!, "Nomor resi")
                  }
                >
                  <Copy className="mr-2 size-3.5" /> Salin No. Resi
                </DropdownMenuItem>
              )}

              {onMore && (
                <>
                  <DropdownMenuSeparator className="bg-neutral-800" />
                  <DropdownMenuItem onClick={() => onMore(order)}>
                    Aksi lainnya...
                  </DropdownMenuItem>
                </>
              )}

              {order.status !== "cancelled" && (
                <>
                  <DropdownMenuSeparator className="bg-neutral-800" />
                  <DropdownMenuItem
                    onClick={() => onCancelOrder?.(order)}
                    className="text-rose-400 focus:text-rose-300"
                  >
                    <XCircle className="mr-2 size-3.5" /> Batalkan Pesanan
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </TableCell>
    </TableRow>
  );
}