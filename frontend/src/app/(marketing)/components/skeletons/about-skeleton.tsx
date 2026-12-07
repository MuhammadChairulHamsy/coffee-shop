import { Skeleton } from "@/components/ui/skeleton";

export const AboutSkeleton = () => {
  return (
    <section className="mb-24 mt-10 lg:mt-24">
      <div className="container mx-auto px-4 md:px-5">
        
        {/* 1. Skeleton Breadcrumb */}
        <div className="mb-6 flex items-center gap-2">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-3" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* 2. Skeleton Hero Section */}
        <div className="flex flex-col items-center justify-between gap-16 lg:flex-row lg:gap-8">
          <div className="flex w-full flex-col justify-start gap-6 lg:w-[55%] lg:pr-8 xl:w-[60%]">
            <Skeleton className="h-7 w-64 rounded-full" />
            <div className="space-y-3">
              <Skeleton className="h-12 w-full max-w-[80%] lg:h-16" />
              <Skeleton className="h-12 w-[90%] lg:h-16" />
            </div>
            <div className="space-y-2 mt-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[95%]" />
              <Skeleton className="h-4 w-[80%]" />
            </div>
            <div className="bg-secondary/50 p-6 rounded-3xl grid grid-cols-2 md:grid-cols-4 gap-6 w-full mt-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-3 w-20" />
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-12 flex w-full justify-center lg:mt-0 lg:w-[45%]">
            <div className="relative z-10 w-[90%] max-w-full sm:w-[70%] lg:w-[60%]">
              <Skeleton className="aspect-[4/5] w-full rounded-md shadow-md" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Skeleton Marquee */}
      <div className="mt-24 w-full overflow-hidden">
        <Skeleton className="h-14 w-full rounded-none" />
      </div>

      {/* 4. Skeleton Why We Founded */}
      <div className="container mx-auto px-4 md:px-5 mt-32 grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-6 lg:col-span-6 lg:pr-8">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-10 w-full lg:h-12" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="mt-6 flex items-center gap-4 border-t border-border/50 pt-6">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-start gap-4 rounded-3xl bg-secondary/20 p-5">
              <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
              <div className="flex flex-col w-full space-y-2">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Skeleton Standards */}
      <div className="mt-32">
        <div className="mb-16 flex flex-col items-center text-center">
          <Skeleton className="mb-3 h-4 w-40" />
          <Skeleton className="h-10 w-full max-w-lg lg:h-12" />
          <Skeleton className="mt-4 h-4 w-full max-w-2xl" />
        </div>
        <div className="container mx-auto px-4 md:px-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-56 w-full rounded-[2rem]" />
          ))}
        </div>
      </div>
    </section>
  );
};