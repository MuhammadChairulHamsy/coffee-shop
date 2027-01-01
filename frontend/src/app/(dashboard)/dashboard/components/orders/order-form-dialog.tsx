"use client";

import * as React from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useOrderDialog } from "@/hooks/use-order-form";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function OrderFormDialog({ open, onOpenChange }: Props) {
  const d = useOrderDialog();

  React.useEffect(() => {
    if (open) d.resetForNew();
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    const ok = await d.submit(e);
    if (ok) onOpenChange(false);
  };

  const errors = d.errors;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto border-neutral-800 bg-neutral-950">
        <DialogHeader>
          <DialogTitle className="text-neutral-50">
            Buat Pesanan Manual
          </DialogTitle>
          <DialogDescription className="text-neutral-400">
            Masukkan data pelanggan, item kopi, pengiriman, dan pembayaran.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Info order */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">No. Pesanan</Label>
              <Input
                {...d.register("orderNumber")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
              {errors.orderNumber && (
                <p className="text-xs text-rose-400">
                  {errors.orderNumber.message}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Channel</Label>
              <Select
                value={d.watch("channel")}
                onValueChange={(v) => d.setValue("channel", v as any)}
              >
                <SelectTrigger className="border-neutral-800 bg-[#0A0A0A]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-neutral-800 bg-neutral-900">
                  <SelectItem value="web">Web Direct</SelectItem>
                  <SelectItem value="whatsapp">WhatsApp</SelectItem>
                  <SelectItem value="b2b">B2B Partner</SelectItem>
                  <SelectItem value="marketplace">Marketplace</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Status</Label>
              <Select
                value={d.watch("status")}
                onValueChange={(v) => d.setValue("status", v as any)}
              >
                <SelectTrigger className="border-neutral-800 bg-[#0A0A0A]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-neutral-800 bg-neutral-900">
                  <SelectItem value="pending">Menunggu Pembayaran</SelectItem>
                  <SelectItem value="confirmed">Perlu Disangrai</SelectItem>
                  <SelectItem value="roasting">Dalam Penggilingan</SelectItem>
                  <SelectItem value="shipping">Dalam Pengiriman</SelectItem>
                  <SelectItem value="completed">Selesai</SelectItem>
                  <SelectItem value="cancelled">Dibatalkan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Pelanggan */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Nama Pelanggan</Label>
              <Input
                {...d.register("customerName")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
              {errors.customerName && (
                <p className="text-xs text-rose-400">
                  {errors.customerName.message}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Telepon</Label>
              <Input
                {...d.register("customerPhone")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
              {errors.customerPhone && (
                <p className="text-xs text-rose-400">
                  {errors.customerPhone.message}
                </p>
              )}
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label className="text-xs text-neutral-400">
                Email (opsional)
              </Label>
              <Input
                {...d.register("customerEmail")}
                placeholder="nama@domain.com (opsional)"
                className="border-neutral-800 bg-[#0A0A0A]"
              />
              {errors.customerEmail && (
                <p className="text-xs text-rose-400">
                  {errors.customerEmail.message}
                </p>
              )}
            </div>
            <div className="space-y-1 sm:col-span-2">
              <Label className="text-xs text-neutral-400">Alamat</Label>
              <Input
                {...d.register("address")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
              {errors.address && (
                <p className="text-xs text-rose-400">
                  {errors.address.message}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Kota</Label>
              <Input
                {...d.register("city")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
              {errors.city && (
                <p className="text-xs text-rose-400">{errors.city.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Kode Pos</Label>
              <Input
                {...d.register("postalCode")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
          </div>

          {/* Items */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-neutral-400">Item Pesanan</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={d.addItem}
              >
                <Plus className="mr-1 size-3.5" /> Tambah Item
              </Button>
            </div>

            {d.fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-3"
              >
                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-5 space-y-1">
                    <Label className="text-[10px] text-neutral-500">
                      Nama Produk
                    </Label>
                    <Input
                      {...d.register(`items.${index}.productName`)}
                      className="border-neutral-800 bg-[#0A0A0A]"
                    />
                  </div>
                  <div className="col-span-3 space-y-1">
                    <Label className="text-[10px] text-neutral-500">
                      Variant
                    </Label>
                    <Input
                      {...d.register(`items.${index}.variant`)}
                      className="border-neutral-800 bg-[#0A0A0A]"
                    />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <Label className="text-[10px] text-neutral-500">
                      Berat
                    </Label>
                    <Input
                      {...d.register(`items.${index}.weight`)}
                      className="border-neutral-800 bg-[#0A0A0A]"
                    />
                  </div>
                  <div className="col-span-2 flex items-end justify-end">
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => d.removeItem(index)}
                      disabled={d.fields.length <= 1}
                      className="text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                  <div className="col-span-3 space-y-1">
                    <Label className="text-[10px] text-neutral-500">
                      Grind
                    </Label>
                    <Input
                      {...d.register(`items.${index}.grind`)}
                      className="border-neutral-800 bg-[#0A0A0A]"
                    />
                  </div>
                  <div className="col-span-3 space-y-1">
                    <Label className="text-[10px] text-neutral-500">Qty</Label>
                    <Input
                      type="number"
                      {...d.register(`items.${index}.quantity`, {
                        valueAsNumber: true,
                      })}
                      className="border-neutral-800 bg-[#0A0A0A]"
                    />
                  </div>
                  <div className="col-span-6 space-y-1">
                    <Label className="text-[10px] text-neutral-500">
                      Harga Satuan (Rp)
                    </Label>
                    <Input
                      type="number"
                      {...d.register(`items.${index}.price`, {
                        valueAsNumber: true,
                      })}
                      className="border-neutral-800 bg-[#0A0A0A]"
                    />
                  </div>
                </div>
              </div>
            ))}
            {errors.items && (
              <p className="text-xs text-rose-400">{errors.items.message}</p>
            )}
          </div>

          {/* Pengiriman & Pembayaran */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Kurir</Label>
              <Input
                {...d.register("courier")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Layanan Kurir</Label>
              <Input
                {...d.register("courierService")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Metode Bayar</Label>
              <Input
                {...d.register("paymentMethod")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Status Bayar</Label>
              <Select
                value={d.watch("paymentStatus")}
                onValueChange={(v) => d.setValue("paymentStatus", v as any)}
              >
                <SelectTrigger className="border-neutral-800 bg-[#0A0A0A]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-neutral-800 bg-neutral-900">
                  <SelectItem value="unpaid">Belum Dibayar</SelectItem>
                  <SelectItem value="paid">Lunas</SelectItem>
                  <SelectItem value="refunded">Refund</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">
                Biaya Kirim (Rp)
              </Label>
              <Input
                type="number"
                {...d.register("shippingCost", { valueAsNumber: true })}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-neutral-400">Diskon (Rp)</Label>
              <Input
                type="number"
                {...d.register("discount", { valueAsNumber: true })}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
          </div>

          {/* Ringkasan */}
          <div className="rounded-lg border border-neutral-800 bg-neutral-900/60 p-3 text-xs">
            <div className="flex justify-between text-neutral-400">
              <span>Subtotal</span>
              <span>Rp {d.subtotal.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Biaya Kirim</span>
              <span>Rp {d.shippingCost.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-neutral-400">
              <span>Diskon</span>
              <span>- Rp {d.discount.toLocaleString("id-ID")}</span>
            </div>
            <div className="mt-1 flex justify-between border-t border-neutral-800 pt-1 text-sm font-semibold text-white">
              <span>Total</span>
              <span>Rp {d.total.toLocaleString("id-ID")}</span>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-neutral-700 text-neutral-300"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={d.submitting}
              className="bg-white text-black hover:bg-neutral-200"
            >
              {d.submitting && <Loader2 className="mr-2 size-4 animate-spin" />}
              Simpan Pesanan
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
