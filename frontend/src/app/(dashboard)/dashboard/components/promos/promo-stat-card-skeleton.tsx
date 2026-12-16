import { Skeleton } from "@/components/ui/skeleton";

export function PromoStatCardSkeleton() {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-5">
      <div className="flex items-center justify-between">
        <Skeleton className="h-3 w-32 bg-neutral-800" />
        <Skeleton className="size-4 rounded-full bg-neutral-800" />
      </div>
      <div className="mt-3 space-y-2">
        <Skeleton className="h-8 w-24 bg-neutral-800" />
        <Skeleton className="h-3 w-36 bg-neutral-800" />
      </div>
    </div>
  );
}