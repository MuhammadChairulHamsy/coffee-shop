"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { usePromoForm } from "@/hooks/use-promo-form";
import { Promo } from "@/schemas/promo.schema";

type PromoFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  promo?: Promo | null; 
};

export function PromoFormDialog({
  open,
  onOpenChange,
  promo,
}: PromoFormDialogProps) {
   const { form, isEdit, isPending, onSubmit } = usePromoForm({
    open,
    promo,
    onSuccess: () => onOpenChange(false),
  });  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit Promo" : "Buat Promo Baru"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Perbarui informasi promo di bawah ini."
              : "Isi data promo yang ingin dibuat."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Kode Promo */}
          <div className="space-y-1.5">
            <Label htmlFor="code">Kode Promo *</Label>
            <Input
              id="code"
              placeholder="WEEKEND25"
              {...form.register("code")}
            />
            {form.formState.errors.code && (
              <p className="text-xs text-rose-400">
                {form.formState.errors.code.message}
              </p>
            )}
          </div>

          {/* Nama Kampanye */}
          <div className="space-y-1.5">
            <Label htmlFor="name">Nama Kampanye *</Label>
            <Input
              id="name"
              placeholder="Weekend Flash Sale"
              {...form.register("name")}
            />
            {form.formState.errors.name && (
              <p className="text-xs text-rose-400">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          {/* Tipe & Nilai */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Tipe Diskon *</Label>
              <Select
                value={form.watch("type")}
                onValueChange={(value) =>
                  form.setValue("type", value as "PERCENTAGE" | "FIXED")
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih tipe" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="PERCENTAGE">Persentase (%)</SelectItem>
                  <SelectItem value="FIXED">Nominal (Rp)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="value">Nilai *</Label>
              <Input
                id="value"
                type="number"
                min={0}
                placeholder="25"
                {...form.register("value")}
              />
              {form.formState.errors.value && (
                <p className="text-xs text-rose-400">
                  {form.formState.errors.value.message}
                </p>
              )}
            </div>
          </div>

          {/* Min Spend & Usage Limit */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="minSpend">Min. Belanja (Rp)</Label>
              <Input
                id="minSpend"
                type="number"
                min={0}
                placeholder="150000"
                {...form.register("minSpend")}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="usageLimit">Batas Penggunaan</Label>
              <Input
                id="usageLimit"
                type="number"
                min={0}
                placeholder="500"
                {...form.register("usageLimit")}
              />
            </div>
          </div>

          {/* Tanggal Mulai & Selesai */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="startDate">Tanggal Mulai *</Label>
              <Input
                id="startDate"
                type="date"
                {...form.register("startDate")}
              />
              {form.formState.errors.startDate && (
                <p className="text-xs text-rose-400">
                  {form.formState.errors.startDate.message}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="endDate">Tanggal Selesai *</Label>
              <Input
                id="endDate"
                type="date"
                {...form.register("endDate")}
              />
              {form.formState.errors.endDate && (
                <p className="text-xs text-rose-400">
                  {form.formState.errors.endDate.message}
                </p>
              )}
            </div>
          </div>

          {/* isActive */}
          <div className="flex items-center gap-2">
            <Checkbox
              id="isActive"
              checked={form.watch("isActive")}
              onCheckedChange={(checked) =>
                form.setValue("isActive", Boolean(checked))
              }
            />
            <Label htmlFor="isActive" className="cursor-pointer">
              Aktifkan promo ini
            </Label>
          </div>
        </form>

        <DialogFooter>
          <Button
            type="button"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            Batal
          </Button>
          <Button type="button" onClick={onSubmit} disabled={isPending}>
            {isPending
              ? "Menyimpan..."
              : isEdit
                ? "Simpan Perubahan"
                : "Buat Promo"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}