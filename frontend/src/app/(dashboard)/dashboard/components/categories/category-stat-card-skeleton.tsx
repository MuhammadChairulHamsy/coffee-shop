import { Skeleton } from "@/components/ui/skeleton";

export function CategoryStatCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#0A0A0A] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <Skeleton className="h-3 w-24 bg-neutral-800" />
        <Skeleton className="size-8 rounded-full bg-neutral-800" />
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <Skeleton className="h-8 w-20 bg-neutral-800" />
        <Skeleton className="h-3 w-32 bg-neutral-800" />
      </div>
    </div>
  );
}
