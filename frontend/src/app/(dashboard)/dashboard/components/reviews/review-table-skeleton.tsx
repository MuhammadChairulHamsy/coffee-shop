import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function ReviewTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i} className="border-neutral-800">
          {/* Checkbox */}
          <TableCell className="px-4 py-4">
            <Skeleton className="size-4 rounded-sm bg-neutral-800" />
          </TableCell>

          {/* Pelanggan (Nama + Email) */}
          <TableCell className="px-4 py-4">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-32 bg-neutral-800" />
              <Skeleton className="h-3 w-40 bg-neutral-800" />
            </div>
          </TableCell>

          {/* Produk Kopi */}
          <TableCell className="px-4 py-4">
            <Skeleton className="h-4 w-36 bg-neutral-800" />
          </TableCell>

          {/* Rating (5 bintang) */}
          <TableCell className="px-4 py-4">
            <div className="flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, starIdx) => (
                <Skeleton
                  key={starIdx}
                  className="size-3.5 rounded-sm bg-neutral-800"
                />
              ))}
            </div>
          </TableCell>

          {/* Ulasan (2 baris teks) */}
          <TableCell className="px-4 py-4">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-3 w-full max-w-48 bg-neutral-800" />
              <Skeleton className="h-3 w-3/4 max-w-36 bg-neutral-800" />
            </div>
          </TableCell>

          {/* Tanggal */}
          <TableCell className="px-4 py-4">
            <Skeleton className="h-3 w-24 bg-neutral-800" />
          </TableCell>

          {/* Status (pill) */}
          <TableCell className="px-4 py-4">
            <Skeleton className="h-5 w-20 rounded-full bg-neutral-800" />
          </TableCell>

          {/* Aksi */}
          <TableCell className="px-4 py-4 text-right">
            <Skeleton className="ml-auto size-7 rounded-md bg-neutral-800" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}