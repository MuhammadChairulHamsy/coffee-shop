import { Skeleton } from "@/components/ui/skeleton";

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-950 p-4 shadow-sm">
          <Skeleton className="mb-4 aspect-square w-full rounded-lg bg-neutral-900" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-3/4 bg-neutral-800" />
            <Skeleton className="h-4 w-1/2 bg-neutral-800" />
            <Skeleton className="mt-2 h-5 w-24 bg-neutral-800" />
          </div>
          <div className="mt-4 flex gap-2">
            <Skeleton className="h-9 flex-1 rounded-md bg-neutral-800" />
            <Skeleton className="h-9 flex-1 rounded-md bg-neutral-800" />
          </div>
        </div>
      ))}
    </div>
  );
}