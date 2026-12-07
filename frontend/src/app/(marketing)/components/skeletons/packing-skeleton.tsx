import { Skeleton } from "@/components/ui/skeleton";

export const PackingSkeleton = () => {
  return (
    <section className="mt-10 overflow-hidden lg:mt-24">
      <div className="container mx-auto px-4 md:px-5">
        
        {/* 1. Breadcrumb Skeleton */}
        <div className="mb-6 flex items-center gap-2">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-3" />
          <Skeleton className="h-4 w-32" />
        </div>

        {/* 2. Hero Skeleton */}
        <div className="flex flex-col items-center justify-between gap-16 lg:flex-row lg:gap-12">
          <div className="flex w-full flex-col items-start gap-6 lg:w-1/2">
            <Skeleton className="h-7 w-48 rounded-full" />
            <div className="w-full space-y-3">
              <Skeleton className="h-12 w-full lg:h-16" />
              <Skeleton className="h-12 w-3/4 lg:h-16" />
            </div>
            <div className="mt-2 w-full space-y-2">
              <Skeleton className="h-4 w-full max-w-lg" />
              <Skeleton className="h-4 w-5/6 max-w-lg" />
              <Skeleton className="h-4 w-4/6 max-w-lg" />
            </div>
            <div className="mt-4 flex w-full gap-3 sm:w-auto">
              <Skeleton className="h-12 w-48 rounded-md" />
              <Skeleton className="h-12 w-44 rounded-md" />
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <Skeleton className="aspect-square w-full max-w-lg rounded-3xl lg:aspect-video" />
          </div>
        </div>

        {/* 3. Anatomy Section Skeleton */}
        <div className="mt-24 flex flex-col items-center space-y-3 text-center">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-10 w-full max-w-lg lg:h-12" />
          <Skeleton className="h-4 w-full max-w-2xl" />
          <Skeleton className="h-4 w-5/6 max-w-xl" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Kiri: List Layer */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex items-start gap-4 rounded-3xl bg-secondary/20 p-5 sm:p-6">
                <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
                <div className="flex w-full flex-col">
                  <div className="flex justify-between">
                    <Skeleton className="h-5 w-1/2" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                  </div>
                  <Skeleton className="mt-3 h-4 w-full" />
                  <Skeleton className="mt-2 h-4 w-4/5" />
                </div>
              </div>
            ))}
          </div>
          {/* Kanan: Gambar & Passport */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col gap-6 rounded-[2rem] bg-secondary/20 p-3 sm:p-6">
              <Skeleton className="aspect-[4/3] w-full rounded-[1.5rem]" />
              <Skeleton className="h-40 w-full rounded-2xl sm:rounded-3xl" />
            </div>
          </div>
        </div>

        {/* 4. Format Options Skeleton */}
        <div className="mt-32">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-10 w-full max-w-md lg:h-12" />
            </div>
            <Skeleton className="h-16 w-full max-w-sm" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex flex-col rounded-[2rem] border border-border/40 bg-background p-5 dark:bg-neutral-900/40">
                <Skeleton className="mb-6 aspect-square w-full rounded-[1.5rem]" />
                <Skeleton className="mb-2 h-3 w-16" />
                <Skeleton className="mb-2 h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="mt-2 h-4 w-5/6" />
                <div className="mt-6 flex items-end justify-between border-t border-border/50 pt-4">
                  <div className="space-y-1">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                  <Skeleton className="h-8 w-8 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};