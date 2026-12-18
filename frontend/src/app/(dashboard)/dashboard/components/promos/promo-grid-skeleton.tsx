import { Skeleton } from "@/components/ui/skeleton";

export function PromoGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-950 p-4 shadow-sm"
        >
          <div className="mb-3 flex items-center justify-between">
            <Skeleton className="h-5 w-20 bg-neutral-800" />
            <Skeleton className="h-3 w-12 bg-neutral-800" />
          </div>
          <Skeleton className="h-4 w-3/4 bg-neutral-800" />
          <Skeleton className="mt-3 h-4 w-1/2 bg-neutral-800" />
          <Skeleton className="mt-2 h-3 w-32 bg-neutral-800" />
          <div className="mt-3 flex flex-col gap-1">
            <Skeleton className="h-3 w-full bg-neutral-800" />
            <Skeleton className="h-1.5 w-full bg-neutral-800" />
          </div>
          <Skeleton className="mt-3 h-3 w-40 bg-neutral-800" />
          <div className="mt-4 flex gap-2">
            <Skeleton className="h-9 flex-1 bg-neutral-800" />
            <Skeleton className="h-9 flex-1 bg-neutral-800" />
          </div>
        </div>
      ))}
    </div>
  );
}