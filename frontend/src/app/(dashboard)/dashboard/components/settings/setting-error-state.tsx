"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ApiError } from "@/lib/api-error";

type SettingErrorStateProps = {
  error: ApiError;
  onRetry?: () => void;
};

const getTitle = (status: number | null): string => {
  switch (status) {
    case 401:
      return "Sesi berakhir";
    case 403:
      return "Akses ditolak";
    case 404:
      return "Endpoint tidak ditemukan";
    case 500:
      return "Server error";
    default:
      return "Gagal memuat pengaturan";
  }
};

export function SettingErrorState({ error, onRetry }: SettingErrorStateProps) {
  const title = getTitle(error.status);

  return (
    <div className="flex h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-rose-500/10">
        <AlertCircle className="size-6 text-rose-400" />
      </div>

      <div className="space-y-1">
        <p className="text-sm font-semibold text-rose-400">{title}</p>
        <p className="text-xs text-neutral-500">
          {error.message || "Terjadi kesalahan saat memuat data"}
        </p>
      </div>

      {onRetry && (
        <Button
          type="button"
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
}