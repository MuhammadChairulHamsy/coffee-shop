"use client";

import * as React from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import {
  createOrderFormSchema,
  type CreateOrderFormValues,
} from "@/schemas/order.schema";
import { orderService } from "@/services/order.service";
import { toApiError } from "@/lib/api-error";
import { orderKeys } from "@/hooks/use-orders";

export function generateOrderNumber() {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ORD-${y}${m}${d}-${rand}`;
}

const defaultItem = {
  productName: "",
  variant: "",
  weight: "250g",
  grind: "",
  quantity: 1,
  price: 0,
};

const defaultValues: CreateOrderFormValues = {
  orderNumber: "",
  customerName: "",
  customerPhone: "",
  customerEmail: "",
  address: "",
  city: "",
  postalCode: "",
  note: "",
  channel: "web",
  status: "pending",
  paymentStatus: "unpaid",
  paymentMethod: "qris",
  courier: "GoSend",
  courierService: "",
  shippingCost: 0,
  discount: 0,
  items: [{ ...defaultItem }],
};

export function useOrderDialog() {
  const qc = useQueryClient();
  const [submitting, setSubmitting] = React.useState(false);

  const form = useForm<CreateOrderFormValues>({
    resolver: zodResolver(createOrderFormSchema),
    defaultValues: { ...defaultValues, orderNumber: generateOrderNumber() },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  const resetForNew = React.useCallback(() => {
    form.reset({ ...defaultValues, orderNumber: generateOrderNumber() });
  }, [form]);

  const items = form.watch("items");
  const shippingCost = Number(form.watch("shippingCost")) || 0;
  const discount = Number(form.watch("discount")) || 0;

  const subtotal = items.reduce(
    (sum, i) => sum + (Number(i.quantity) || 0) * (Number(i.price) || 0),
    0,
  );
  const total = subtotal + shippingCost - discount;

  // Submit manual yang mengembalikan boolean (true = sukses)
  const submit = async (e?: React.FormEvent): Promise<boolean> => {
    e?.preventDefault();
    const valid = await form.trigger();
    if (!valid) return false;

    const values = form.getValues();

    try {
      setSubmitting(true);
      await orderService.create({
        ...values,
        customerEmail: values.customerEmail || undefined,
      });
      toast.success("Pesanan manual berhasil dibuat");
      qc.invalidateQueries({ queryKey: orderKeys.all });
      return true;
    } catch (error) {
      toast.error(toApiError(error).message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const addItem = () => append({ ...defaultItem });
  const removeItem = (index: number) => remove(index);

  return {
    // form utils
    form,
    register: form.register,
    watch: form.watch,
    setValue: form.setValue,
    errors: form.formState.errors,
    // items
    fields,
    addItem,
    removeItem,
    // computed
    subtotal,
    shippingCost,
    discount,
    total,
    // submit
    submitting,
    submit,
    resetForNew,
  };
}