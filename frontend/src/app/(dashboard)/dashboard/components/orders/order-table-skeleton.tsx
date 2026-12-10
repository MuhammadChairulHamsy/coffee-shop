import { TableCell, TableRow } from "@/components/ui/table";

export function OrderTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i} className="border-border/40 hover:bg-transparent">
          {/* No. Pesanan & Tanggal */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <div className="h-4 w-24 animate-pulse rounded bg-neutral-800" />
              <div className="h-3 w-32 animate-pulse rounded bg-neutral-800" />
              <div className="mt-1 h-5 w-20 animate-pulse rounded bg-neutral-800" />
            </div>
          </TableCell>

          {/* Pelanggan */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <div className="h-4 w-32 animate-pulse rounded bg-neutral-800" />
              <div className="h-3 w-40 animate-pulse rounded bg-neutral-800" />
            </div>
          </TableCell>

          {/* Detail Item & Kopi */}
          <TableCell className="w-1/4 px-5 py-4 align-top">
            <div className="flex flex-col gap-3 border-l-2 border-neutral-800 pl-3">
              <div className="flex flex-col gap-1.5">
                <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-800" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-neutral-800" />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-800" />
                <div className="h-3 w-1/3 animate-pulse rounded bg-neutral-800" />
              </div>
            </div>
          </TableCell>

          {/* Total Pembayaran */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <div className="h-5 w-24 animate-pulse rounded bg-neutral-800" />
              <div className="h-5 w-16 animate-pulse rounded bg-neutral-800" />
            </div>
          </TableCell>

          {/* Metode Pengiriman */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <div className="size-4 animate-pulse rounded-full bg-neutral-800" />
                <div className="h-4 w-28 animate-pulse rounded bg-neutral-800" />
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 animate-pulse rounded-full bg-neutral-800" />
                <div className="h-3 w-32 animate-pulse rounded bg-neutral-800" />
              </div>
            </div>
          </TableCell>

          {/* Aksi */}
          <TableCell className="px-5 py-4 text-right align-top">
            <div className="ml-auto size-8 animate-pulse rounded bg-neutral-800" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}