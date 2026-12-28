"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onChange: (page: number) => void;
};

export function AuditPagination({
  page,
  totalPages,
  total,
  limit,
  onChange,
}: Props) {
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1,
  );

  return (
    <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
      <p className="text-xs text-neutral-500">
        Menampilkan {start}–{end} dari {total} log aktivitas
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={page <= 1}
          className="flex items-center gap-1 rounded-md border border-neutral-800 px-2.5 py-1.5 text-xs text-neutral-400 hover:bg-neutral-900 disabled:opacity-40"
        >
          <ChevronLeft className="size-3.5" /> Sebelumnya
        </button>

        {pages.map((p, idx) => (
          <span key={p} className="flex items-center">
            {idx > 0 && pages[idx - 1] !== p - 1 && (
              <span className="px-1 text-xs text-neutral-600">…</span>
            )}
            <button
              onClick={() => onChange(p)}
              className={`size-7 rounded-md text-xs font-medium ${
                p === page
                  ? "bg-white text-black"
                  : "border border-neutral-800 text-neutral-400 hover:bg-neutral-900"
              }`}
            >
              {p}
            </button>
          </span>
        ))}

        <button
          onClick={() => onChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
          className="flex items-center gap-1 rounded-md border border-neutral-800 px-2.5 py-1.5 text-xs text-neutral-400 hover:bg-neutral-900 disabled:opacity-40"
        >
          Selanjutnya <ChevronRight className="size-3.5" />
        </button>
      </div>
    </div>
  );
}