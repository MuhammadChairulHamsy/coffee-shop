"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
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
import {
  promoFormSchema,
  type PromoFormInput,
  type PromoFormOutput,
  type Promo,
} from "@/schemas/promo.schema";
import { useCreatePromo, useUpdatePromo } from "@/hooks/use-promo";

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
  const isEdit = Boolean(promo);
  const createMutation = useCreatePromo();
  const updateMutation = useUpdatePromo();

  const form = useForm<PromoFormInput, any, PromoFormOutput>({
    resolver: zodResolver(promoFormSchema),
    defaultValues: {
      code: "",
      name: "",
      type: "PERCENTAGE",
      value: 0,
      minSpend: 0,
      usageLimit: 0,
      startDate: "",
      endDate: "",
      isActive: true,
    },
  });

  // Reset form saat dialog dibuka
  React.useEffect(() => {
    if (open) {
      form.reset({
        code: promo?.code ?? "",
        name: promo?.name ?? "",
        type: promo?.type ?? "PERCENTAGE",
        value: promo?.value ?? 0,
        minSpend: promo?.minSpend ?? 0,
        usageLimit: promo?.usageLimit ?? 0,
        startDate: promo?.startDate
          ? new Date(promo.startDate).toISOString().split("T")[0]
          : "",
        endDate: promo?.endDate
          ? new Date(promo.endDate).toISOString().split("T")[0]
          : "",
        isActive: promo?.isActive ?? true,
      });
    }
  }, [open, promo, form]);

  const isPending = createMutation.isPending || updateMutation.isPending;

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      const payload = {
        ...values,
        // Konversi string tanggal ke ISO Date
        startDate: new Date(values.startDate).toISOString(),
        endDate: new Date(values.endDate).toISOString(),
      };

      if (isEdit && promo) {
        await updateMutation.mutateAsync({ id: promo.id, payload });
        toast.success("Promo berhasil diperbarui");
      } else {
        await createMutation.mutateAsync(payload);
        toast.success("Promo berhasil dibuat");
      }
      onOpenChange(false);
    } catch (error: any) {
      toast.error(error.message || "Gagal menyimpan promo");
    }
  });

  return (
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
            variant="outline"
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