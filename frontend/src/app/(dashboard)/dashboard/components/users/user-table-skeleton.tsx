"use-client"

import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function UserTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i} className="border-neutral-800">
          {/* Checkbox Skeleton */}
          <TableCell className="px-4 py-3">
            <Skeleton className="size-4 rounded-sm bg-neutral-800" />
          </TableCell>
          
          {/* Avatar & Nama Skeleton */}
          <TableCell className="px-4 py-3">
            <div className="flex items-center gap-3">
              <Skeleton className="size-8 rounded-full bg-neutral-800" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-32 bg-neutral-800" />
                <Skeleton className="h-3 w-48 bg-neutral-800" />
              </div>
            </div>
          </TableCell>
          
          {/* Role Skeleton */}
          <TableCell className="px-4 py-3">
            <Skeleton className="h-4 w-16 bg-neutral-800" />
          </TableCell>
          
          {/* Status Skeleton */}
          <TableCell className="px-4 py-3">
            <Skeleton className="h-5 w-20 rounded-full bg-neutral-800" />
          </TableCell>
          
          {/* Tanggal Skeleton */}
          <TableCell className="px-4 py-3">
            <Skeleton className="h-4 w-24 bg-neutral-800" />
          </TableCell>
          
          {/* Aksi Skeleton */}
          <TableCell className="px-4 py-3">
            <div className="flex justify-end gap-2">
              <Skeleton className="size-7 rounded-md bg-neutral-800" />
              <Skeleton className="size-7 rounded-md bg-neutral-800" />
              <Skeleton className="size-7 rounded-md bg-neutral-800" />
            </div>
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}