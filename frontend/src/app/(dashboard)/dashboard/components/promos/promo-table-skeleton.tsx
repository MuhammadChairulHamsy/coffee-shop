import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function PromoTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i} className="border-neutral-800">
          {/* Checkbox Skeleton */}
          <TableCell className="px-4 py-4">
            <Skeleton className="size-4 rounded-sm bg-neutral-800" />
          </TableCell>

          {/* Kode & Nama Promo Skeleton */}
          <TableCell className="px-4 py-4">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-24 bg-neutral-800" />
              <Skeleton className="h-3 w-36 bg-neutral-800" />
            </div>
          </TableCell>

          {/* Tipe Diskon Skeleton */}
          <TableCell className="px-4 py-4">
            <Skeleton className="h-4 w-16 bg-neutral-800" />
          </TableCell>

          {/* Nilai Potongan Skeleton */}
          <TableCell className="px-4 py-4">
            <Skeleton className="h-4 w-14 bg-neutral-800" />
          </TableCell>

          {/* Penggunaan Skeleton (progress bar) */}
          <TableCell className="px-4 py-4">
            <div className="flex flex-col gap-2 max-w-36">
              <div className="flex items-center justify-between">
                <Skeleton className="h-3 w-16 bg-neutral-800" />
                <Skeleton className="h-3 w-8 bg-neutral-800" />
              </div>
              <Skeleton className="h-1.5 w-full rounded-full bg-neutral-800" />
            </div>
          </TableCell>

          {/* Masa Berlaku Skeleton */}
          <TableCell className="px-4 py-4">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-3 w-20 bg-neutral-800" />
              <Skeleton className="h-2.5 w-24 bg-neutral-800" />
            </div>
          </TableCell>

          {/* Status Skeleton */}
          <TableCell className="px-4 py-4">
            <Skeleton className="h-5 w-16 rounded-full bg-neutral-800" />
          </TableCell>

          {/* Aksi Skeleton */}
          <TableCell className="px-4 py-4 text-right">
            <div className="flex justify-end gap-1">
              <Skeleton className="size-7 rounded-md bg-neutral-800" />
              <Skeleton className="size-7 rounded-md bg-neutral-800" />
            </div>
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}