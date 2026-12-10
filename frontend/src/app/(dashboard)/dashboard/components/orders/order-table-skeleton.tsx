import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function OrderTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i} className="border-neutral-800">
          
          {/* No. Pesanan & Tanggal */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24 bg-neutral-800" />
              <Skeleton className="h-3 w-32 bg-neutral-800" />
              <Skeleton className="mt-1 h-5 w-20 rounded bg-neutral-800" />
            </div>
          </TableCell>

          {/* Pelanggan */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-32 bg-neutral-800" />
              <Skeleton className="h-3 w-40 bg-neutral-800" />
            </div>
          </TableCell>

          {/* Detail Item & Kopi */}
          <TableCell className="w-1/4 px-5 py-4 align-top">
            <div className="flex flex-col gap-3 border-l-2 border-muted pl-3">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-3/4 bg-neutral-800" />
                <Skeleton className="h-3 w-1/2 bg-neutral-800" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-2/3 bg-neutral-800" />
                <Skeleton className="h-3 w-1/3 bg-neutral-800" />
              </div>
            </div>
          </TableCell>

          {/* Total Pembayaran */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-5 w-24 bg-neutral-800" />
              <Skeleton className="h-5 w-16 rounded bg-neutral-800" />
            </div>
          </TableCell>

          {/* Metode Pengiriman */}
          <TableCell className="px-5 py-4 align-top">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Skeleton className="size-4 rounded-full bg-neutral-800" />
                <Skeleton className="h-4 w-28 bg-neutral-800" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="size-3 rounded-full bg-neutral-800" />
                <Skeleton className="h-3 w-32 bg-neutral-800" />
              </div>
            </div>
          </TableCell>

          {/* Aksi */}
          <TableCell className="px-5 py-4 text-right align-top">
            <Skeleton className="ml-auto size-8 rounded bg-neutral-800" />
          </TableCell>
          
        </TableRow>
      ))}
    </>
  );
}