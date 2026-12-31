"use-client"

export function AuditStatCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#0A0A0A] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="h-3 w-28 animate-pulse rounded bg-neutral-800" />
        <div className="size-8 animate-pulse rounded-full bg-neutral-800" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-7 w-20 animate-pulse rounded bg-neutral-800" />
        <div className="h-3 w-32 animate-pulse rounded bg-neutral-800" />
      </div>
    </div>
  );
}