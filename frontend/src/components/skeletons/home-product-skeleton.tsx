export function HomeProductSkeleton() {
  return (
    <div className="w-full max-w-[320px] rounded-3xl border border-border/40 bg-background p-5">
      {/* Gambar Skeleton */}
      <div className="mb-6 aspect-square w-full animate-pulse rounded-2xl bg-muted/60" />
      
      {/* Teks Skeleton */}
      <div className="flex flex-col gap-3">
        <div className="h-3 w-1/3 animate-pulse rounded bg-muted/60" />
        <div className="h-6 w-3/4 animate-pulse rounded bg-muted/60" />
        <div className="h-4 w-full animate-pulse rounded bg-muted/60" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-muted/60" />
        <div className="mt-2 h-6 w-1/4 animate-pulse rounded bg-muted/60" />
      </div>

      {/* Tombol Skeleton */}
      <div className="mt-6 flex gap-3 border-t border-border/50 pt-5">
        <div className="h-10 flex-1 animate-pulse rounded-xl bg-muted/60" />
        <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-muted/60" />
      </div>
    </div>
  );
}