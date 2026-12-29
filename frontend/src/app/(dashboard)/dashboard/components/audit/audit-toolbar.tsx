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

type Props = {
  search: string;
  onSearch: (v: string) => void;
  moduleFilter: string;
  onModuleFilter: (v: string) => void;
  actionFilter: string;
  onActionFilter: (v: string) => void;
};

export function AuditToolbar({
  search,
  onSearch,
  moduleFilter,
  onModuleFilter,
  actionFilter,
  onActionFilter,
}: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-3 md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
        <Input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Cari nama pengguna, aktivitas, atau alamat IP..."
          className="border-neutral-800 bg-[#0A0A0A] pl-9 text-sm text-neutral-200"
        />
      </div>

      <Select
        value={moduleFilter}
        onValueChange={(v) => v && onModuleFilter(v)}
      >
        <SelectTrigger className="w-full border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 md:w-44">
          <SelectValue placeholder="Semua Modul" />
        </SelectTrigger>
        <SelectContent className="border-neutral-800 bg-neutral-900">
          <SelectItem value="all">Semua Modul</SelectItem>
          <SelectItem value="StoreSettings">Store Settings</SelectItem>
          <SelectItem value="User">User</SelectItem>
          <SelectItem value="TwoFactor">Two Factor</SelectItem>
          <SelectItem value="Session">Session</SelectItem>
          <SelectItem value="Products">Products</SelectItem>
          <SelectItem value="Promo">Promo</SelectItem>
          <SelectItem value="Review">Review</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={actionFilter}
        onValueChange={(v) => v && onActionFilter(v)}
      >
        <SelectTrigger className="w-full border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200 md:w-40">
          <SelectValue placeholder="Semua Aksi" />
        </SelectTrigger>
        <SelectContent className="border-neutral-800 bg-neutral-900">
          <SelectItem value="all">Semua Aksi</SelectItem>
          <SelectItem value="UPDATE">Update</SelectItem>
          <SelectItem value="CREATE">Create</SelectItem>
          <SelectItem value="DELETE">Delete</SelectItem>
          <SelectItem value="SECURITY">Security</SelectItem>
          <SelectItem value="LOGIN">Login</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}