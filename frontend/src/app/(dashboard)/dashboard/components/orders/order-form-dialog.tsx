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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    const ok = await d.submit(e);
    if (ok) onOpenChange(false);
  };

  const errors = d.errors;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] w-[95vw] max-w-4xl overflow-y-auto border-neutral-800 bg-neutral-950 p-6 sm:p-8">
        <DialogHeader className="space-y-1.5">
          <DialogTitle className="text-lg text-neutral-50">
            Buat Pesanan Manual
          </DialogTitle>
          <DialogDescription className="text-sm text-neutral-400">
            Masukkan data pelanggan, item kopi, pengiriman, dan pembayaran.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 space-y-6">
          {/* Info order */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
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
          </section>

          {/* Pelanggan */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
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

            <div className="space-y-1.5 sm:col-span-2">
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

            <div className="space-y-1.5 sm:col-span-2">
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

            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Kota</Label>
              <Input
                {...d.register("city")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
              {errors.city && (
                <p className="text-xs text-rose-400">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Kode Pos</Label>
              <Input
                {...d.register("postalCode")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
          </section>

          {/* Items */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-xs text-neutral-400">Item Pesanan</Label>
                <p className="text-[11px] text-neutral-600">
                  Tambahkan satu atau lebih varian kopi.
                </p>
              </div>

              <Button
                type="button"
                size="sm"
                onClick={d.addItem}
                className="cursor-pointer bg-white text-black hover:bg-neutral-200"
              >
                <Plus className="mr-1 size-3.5" /> Tambah Item
              </Button>
            </div>

            <div className="space-y-3">
              {d.fields.map((field, index) => (
                <div
                  key={field.id}
                  className="rounded-xl border border-neutral-800 bg-neutral-900/40 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                      Item #{index + 1}
                    </span>

                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => d.removeItem(index)}
                      disabled={d.fields.length <= 1}
                      className="size-7 text-rose-400 hover:bg-rose-950/30 hover:text-rose-300"
                      aria-label="Hapus item"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                    <div className="space-y-1.5 sm:col-span-6">
                      <Label className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Nama Produk
                      </Label>
                      <Input
                        {...d.register(`items.${index}.productName`)}
                        className="border-neutral-800 bg-[#0A0A0A]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3">
                      <Label className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Variant
                      </Label>
                      <Input
                        {...d.register(`items.${index}.variant`)}
                        className="border-neutral-800 bg-[#0A0A0A]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-3">
                      <Label className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Berat
                      </Label>
                      <Input
                        {...d.register(`items.${index}.weight`)}
                        className="border-neutral-800 bg-[#0A0A0A]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-4">
                      <Label className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Grind
                      </Label>
                      <Input
                        {...d.register(`items.${index}.grind`)}
                        className="border-neutral-800 bg-[#0A0A0A]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <Label className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Qty
                      </Label>
                      <Input
                        type="number"
                        min={1}
                        {...d.register(`items.${index}.quantity`, {
                          valueAsNumber: true,
                        })}
                        className="border-neutral-800 bg-[#0A0A0A]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-6">
                      <Label className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Harga Satuan (Rp)
                      </Label>
                      <Input
                        type="number"
                        min={0}
                        {...d.register(`items.${index}.price`, {
                          valueAsNumber: true,
                        })}
                        className="border-neutral-800 bg-[#0A0A0A]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {errors.items && (
              <p className="text-xs text-rose-400">{errors.items.message}</p>
            )}
          </section>

          {/* Pengiriman & Pembayaran */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Kurir</Label>
              <Input
                {...d.register("courier")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Layanan Kurir</Label>
              <Input
                {...d.register("courierService")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Metode Bayar</Label>
              <Input
                {...d.register("paymentMethod")}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">
                Biaya Kirim (Rp)
              </Label>
              <Input
                type="number"
                min={0}
                {...d.register("shippingCost", { valueAsNumber: true })}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs text-neutral-400">Diskon (Rp)</Label>
              <Input
                type="number"
                min={0}
                {...d.register("discount", { valueAsNumber: true })}
                className="border-neutral-800 bg-[#0A0A0A]"
              />
            </div>
          </section>

          {/* Ringkasan */}
          <section className="grid grid-cols-1 gap-4 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 text-xs sm:grid-cols-2">
            <div className="space-y-1.5 text-neutral-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rp {d.subtotal.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between">
                <span>Biaya Kirim</span>
                <span>Rp {d.shippingCost.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between">
                <span>Diskon</span>
                <span>- Rp {d.discount.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-lg border border-neutral-800 bg-neutral-950 p-3 sm:border-l">
              <span className="text-[11px] uppercase tracking-wider text-neutral-500">
                Total Pembayaran
              </span>
              <span className="mt-1 text-lg font-bold text-white">
                Rp {d.total.toLocaleString("id-ID")}
              </span>
            </div>
          </section>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="destructive"
              onClick={() => onOpenChange(false)}
              className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
            >
              Batal
            </Button>
            <Button
              type="submit"
              variant="secondary"
              disabled={d.submitting}
              className="cursor-pointer bg-white text-black hover:bg-neutral-200"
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
