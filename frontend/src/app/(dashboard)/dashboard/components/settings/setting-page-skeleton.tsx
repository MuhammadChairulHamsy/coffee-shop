import { Skeleton } from "@/components/ui/skeleton";
import { SettingCardSkeleton } from "./setting-card-skeleton";

export function SettingPageSkeleton() {
  return (
    <div className="space-y-6 pb-10">
      {/* Header skeleton */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="space-y-2">
          <Skeleton className="h-7 w-48 bg-neutral-800" />
          <Skeleton className="h-4 w-80 bg-neutral-800" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-10 w-20 rounded-md bg-neutral-800" />
          <Skeleton className="h-10 w-36 rounded-md bg-neutral-800" />
        </div>
      </div>

      {/* Tabs skeleton */}
      <div className="flex gap-6 border-b border-neutral-800 pb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-24 bg-neutral-800" />
        ))}
      </div>

      {/* Content grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Kiri (2/3) — 3 cards */}
        <div className="space-y-6 lg:col-span-2">
          <SettingCardSkeleton rows={3} />
          <SettingCardSkeleton rows={2} />
          <SettingCardSkeleton rows={1} />
        </div>

        {/* Kanan (1/3) — 2 cards */}
        <div className="space-y-6 lg:col-span-1">
          {/* Status card skeleton */}
          <div className="rounded-2xl border border-neutral-800 bg-[#0A0A0A] p-6 shadow-sm">
            <Skeleton className="mb-6 h-4 w-32 bg-neutral-800" />
            <Skeleton className="h-5 w-20 rounded-full bg-neutral-800" />
            <div className="mt-4 space-y-2">
              <Skeleton className="h-3 w-full bg-neutral-800" />
              <Skeleton className="h-3 w-5/6 bg-neutral-800" />
            </div>
            <Skeleton className="mt-5 h-14 w-full rounded-xl bg-neutral-800" />
          </div>

          {/* Integrations card skeleton */}
          <div className="rounded-2xl border border-neutral-800 bg-[#0A0A0A] p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <Skeleton className="h-4 w-32 bg-neutral-800" />
              <Skeleton className="h-3 w-16 bg-neutral-800" />
            </div>
            <Skeleton className="mb-4 h-3 w-full bg-neutral-800" />
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg bg-neutral-800" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}