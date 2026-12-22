import { Skeleton } from "@/components/ui/skeleton";

type SettingsCardSkeletonProps = {
  rows?: number;
};

export function SettingCardSkeleton({ rows = 3 }: SettingsCardSkeletonProps) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-[#0A0A0A] p-6 shadow-sm">
      {/* Header skeleton */}
      <div className="mb-6 flex items-start justify-between">
        <div className="space-y-2">
          <Skeleton className="h-4 w-40 bg-neutral-800" />
          <Skeleton className="h-3 w-64 bg-neutral-800" />
        </div>
        <Skeleton className="size-4 rounded bg-neutral-800" />
      </div>

      {/* Body skeleton */}
      <div className="space-y-4">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="space-y-2">
            <Skeleton className="h-3 w-24 bg-neutral-800" />
            <Skeleton className="h-10 w-full rounded-md bg-neutral-800" />
          </div>
        ))}
      </div>
    </div>
  );
}