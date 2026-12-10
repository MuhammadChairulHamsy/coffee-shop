import { TableCell, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export function CategoryTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <TableRow key={i} className="border-neutral-800">
          <TableCell className="px-4 py-3">
            <Skeleton className="size-4 rounded-sm bg-neutral-800" />
          </TableCell>
          <TableCell className="px-4 py-3">
            <div className="flex items-center gap-3">
              <Skeleton className="size-12 rounded-md bg-neutral-800" />
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-32 bg-neutral-800" />
                <Skeleton className="h-3 w-20 bg-neutral-800" />
              </div>
            </div>
          </TableCell>
          <TableCell className="hidden px-4 py-3 lg:table-cell">
            <Skeleton className="h-4 w-40 bg-neutral-800" />
          </TableCell>
          <TableCell className="px-4 py-3">
            <Skeleton className="mx-auto h-4 w-20 bg-neutral-800" />
          </TableCell>
          <TableCell className="hidden px-4 py-3 lg:table-cell">
            <Skeleton className="h-5 w-16 rounded-full bg-neutral-800" />
          </TableCell>
          <TableCell className="hidden px-4 py-3 lg:table-cell">
            <Skeleton className="h-5 w-16 rounded-full bg-neutral-800" />
          </TableCell>
          <TableCell className="hidden px-4 py-3 xl:table-cell">
            <Skeleton className="h-5 w-12 rounded-full bg-neutral-800" />
          </TableCell>
          <TableCell className="px-4 py-3">
            <Skeleton className="ml-auto size-8 bg-neutral-800" />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}