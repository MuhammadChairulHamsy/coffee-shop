"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ORDER_COURIER_OPTIONS,
  ORDER_RANGE_OPTIONS,
} from "@/constants/order-filter";

type Props = {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  range: string;
  onRangeChange: (v: "24h" | "7d" | "30d" | "all") => void;
  courier: string;
  onCourierChange: (v: string) => void;
  onReset: () => void;
};

export function OrderFilters({
  searchQuery,
  onSearchChange,
  range,
  onRangeChange,
  courier,
  onCourierChange,
  onReset,
}: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-3 md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
        <Input
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari nomor order (#ORD-...), nama pelanggan, atau kota..."
          className="border-neutral-800 bg-[#0A0A0A] pl-9 text-sm text-neutral-200"
        />
      </div>

      <Select value={range} onValueChange={(v) => v && onRangeChange(v as any)}>
        <SelectTrigger className="w-full border-neutral-800 bg-[#0A0A0A] text-xs text-neutral-200 md:w-48">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="border-neutral-800 bg-neutral-900">
          {ORDER_RANGE_OPTIONS.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={courier} onValueChange={(v) => v && onCourierChange(v)}>
        <SelectTrigger className="w-full border-neutral-800 bg-[#0A0A0A] text-xs text-neutral-200 md:w-64">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="border-neutral-800 bg-neutral-900">
          {ORDER_COURIER_OPTIONS.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}