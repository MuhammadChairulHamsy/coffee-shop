import {
  TableCell,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function TopProductsTableSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i} className="border-neutral-800">
          {/* Produk & Asal Biji */}
          <TableCell>
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-md bg-neutral-800" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-36 bg-neutral-800" />
                <Skeleton className="h-3 w-48 bg-neutral-800" />
              </div>
            </div>
          </TableCell>

          {/* Kategori */}
          <TableCell>
            <Skeleton className="h-5 w-20 rounded-full bg-neutral-800" />
          </TableCell>

          {/* Skor SCA & Roast */}
          <TableCell>
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-14 bg-neutral-800" />
              <Skeleton className="h-3 w-24 bg-neutral-800" />
            </div>
          </TableCell>

          {/* Penjualan Bulan Ini */}
          <TableCell>
            <Skeleton className="h-4 w-24 bg-neutral-800" />
          </TableCell>

          {/* Level Stok */}
          <TableCell>
            <div className="w-32 space-y-1.5">
              <div className="flex justify-between">
                <Skeleton className="h-3 w-8 bg-neutral-800" />
                <Skeleton className="h-3 w-16 bg-neutral-800" />
              </div>
              <Skeleton className="h-1.5 w-full rounded-full bg-neutral-800" />
            </div>
          </TableCell>

          {/* Harga Satuan */}
          <TableCell>
            <Skeleton className="h-4 w-20 bg-neutral-800" />
          </TableCell>

          {/* Status */}
          <TableCell>
            <Skeleton className="h-6 w-20 rounded-full bg-neutral-800" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}