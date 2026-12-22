"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TableCell, TableRow } from "@/components/ui/table";
import type { ApiError } from "@/lib/api-error";

const getTitle = (status: number | null): string => {
  switch (status) {
    case 401: return "Sesi berakhir";
    case 403: return "Akses ditolak";
    case 404: return "Endpoint tidak ditemukan";
    case 500: return "Server error";
    default: return "Gagal memuat data";
  }
};

type PromoErrorStateProps = {
  error: ApiError;
  onRetry?: () => void;
  variant?: "table" | "grid";
};

export function PromoErrorState({
  error,
  onRetry,
  variant = "table",
}: PromoErrorStateProps) {
  const title = getTitle(error.status);

  const content = (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-2">
      <div className="flex size-12 items-center justify-center rounded-full bg-rose-500/10">
        <AlertCircle className="size-5 text-rose-400" />
      </div>
      <p className="text-sm font-medium text-rose-400">{title}</p>
      <p className="text-xs text-neutral-500">{error.message}</p>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          className="mt-2 cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
        >
          <RefreshCw className="mr-2 size-3.5" /> Coba lagi
        </Button>
      )}
    </div>
  );

  if (variant === "grid") {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-neutral-800 bg-[#0A0A0A]">
        {content}
      </div>
    );
  }

  return (
    <TableRow className="border-neutral-800">
      <TableCell colSpan={8} className="px-4 py-16 text-center">
        {content}
      </TableCell>
    </TableRow>
  );
}