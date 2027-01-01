"use client";

import { X, MapPin, Phone, Mail, Truck, CreditCard, Package } from "lucide-react";
import type { Order } from "@/schemas/order.schema";
import { Badge } from "@/components/ui/badge";
import {
  CHANNEL_LABEL,
  STATUS_LABEL,
  STATUS_STYLE,
  formatRupiah,
} from "@/lib/order-meta";

type Props = {
  order: Order | null;
  open: boolean;
  onClose: () => void;
};

export function OrderDetailModal({ order, open, onClose }: Props) {
  if (!open || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="max-h-[85vh] w-full max-w-2xl overflow-x-hidden overflow-y-auto rounded-xl border border-neutral-800 bg-neutral-900 p-6">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-semibold text-neutral-100">
                #{order.orderNumber}
              </h3>
              <Badge
                variant="outline"
                className={`rounded-full text-[11px] ${
                  STATUS_STYLE[order.status] ??
                  "border-neutral-700 text-neutral-300"
                }`}
              >
                {STATUS_LABEL[order.status] ?? order.status}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-neutral-500">
              {new Date(order.createdAt).toLocaleString("id-ID")} ·{" "}
              {CHANNEL_LABEL[order.channel] ?? order.channel}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-neutral-500 hover:text-neutral-200"
            aria-label="Tutup"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {/* Pelanggan */}
          <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              Pelanggan
            </p>
            <p className="text-sm font-medium text-neutral-200">
              {order.customerName}
            </p>
            <div className="mt-1 space-y-1 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <Phone className="size-3.5" />
                <span>{order.customerPhone}</span>
              </div>
              {order.customerEmail && (
                <div className="flex items-center gap-2">
                  <Mail className="size-3.5" />
                  <span className="break-all">{order.customerEmail}</span>
                </div>
              )}
            </div>
          </div>

          {/* Pengiriman */}
          <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-3">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              Pengiriman
            </p>
            <div className="flex items-start gap-2 text-xs text-neutral-300">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-neutral-500" />
              <div>
                <p>{order.address}</p>
                <p className="text-neutral-500">
                  {order.city}
                  {order.postalCode ? `, ${order.postalCode}` : ""}
                </p>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs text-neutral-300">
              <Truck className="size-3.5 text-neutral-500" />
              <span>
                {order.courier}
                {order.courierService ? ` — ${order.courierService}` : ""}
              </span>
            </div>
            {order.trackingNumber && (
              <p className="mt-1 text-[11px] font-mono text-neutral-400">
                Resi: {order.trackingNumber}
              </p>
            )}
          </div>
        </div>

        {/* Items */}
        <div className="mt-4">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            <Package className="size-3.5" /> Item Pesanan
          </p>
          <div className="space-y-2">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-lg border border-neutral-800 bg-neutral-950 p-2.5 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-medium text-neutral-200">
                    {item.quantity}x {item.productName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-neutral-500">
                    {[item.variant, item.weight, item.grind]
                      .filter(Boolean)
                      .join(" · ") || "-"}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-medium text-neutral-200">
                    {formatRupiah(item.price * item.quantity)}
                  </p>
                  <p className="text-[11px] text-neutral-500">
                    @ {formatRupiah(item.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ringkasan pembayaran */}
        <div className="mt-4 rounded-lg border border-neutral-800 bg-neutral-950 p-3 text-xs">
          <div className="flex items-center justify-between text-neutral-400">
            <span>Subtotal</span>
            <span>{formatRupiah(order.subtotal)}</span>
          </div>
          <div className="mt-1 flex items-center justify-between text-neutral-400">
            <span>Biaya Kirim</span>
            <span>{formatRupiah(order.shippingCost)}</span>
          </div>
          {order.discount > 0 && (
            <div className="mt-1 flex items-center justify-between text-neutral-400">
              <span>Diskon</span>
              <span>- {formatRupiah(order.discount)}</span>
            </div>
          )}
          <div className="mt-2 flex items-center justify-between border-t border-neutral-800 pt-2 text-sm font-semibold text-white">
            <span>Total</span>
            <span>{formatRupiah(order.total)}</span>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[11px] text-neutral-500">
            <CreditCard className="size-3.5" />
            <span>
              {order.paymentMethod} ·{" "}
              {order.paymentStatus === "paid"
                ? "Lunas"
                : order.paymentStatus === "refunded"
                  ? "Refund"
                  : "Belum Dibayar"}
            </span>
          </div>
        </div>

        {order.note && (
          <div className="mt-3 rounded-lg border border-amber-900/50 bg-amber-950/20 p-2.5 text-xs text-amber-300">
            Catatan: {order.note}
          </div>
        )}

        {/* Footer */}
        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-lg border border-neutral-700 px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-800"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}