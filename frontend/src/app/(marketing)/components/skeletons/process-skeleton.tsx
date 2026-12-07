import { Skeleton } from "@/components/ui/skeleton";

export const ProcessSkeleton = () => {
  return (
    <section className="mt-10 overflow-hidden lg:mt-16">
      <div className="container mx-auto px-4 md:px-5">
        
        {/* 1. Skeleton Breadcrumb */}
        <div className="mb-6 flex justify-center">
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-12" />
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-6 w-64 rounded-full" />
          </div>
        </div>

        {/* 2. Skeleton Header */}
        <div className="flex flex-col items-center justify-center gap-6 lg:gap-8">
          <Skeleton className="h-8 w-64 rounded-full" />
          <div className="space-y-4 text-center">
            <Skeleton className="mx-auto h-10 w-full max-w-lg lg:h-14" />
            <Skeleton className="mx-auto h-10 w-3/4 max-w-md lg:h-14" />
          </div>
          <div className="space-y-2 text-center">
            <Skeleton className="mx-auto h-4 w-96 max-w-full" />
            <Skeleton className="mx-auto h-4 w-64 max-w-full" />
          </div>
        </div>

        {/* 3. Skeleton Stat Cards */}
        <div className="mt-16 flex justify-center">
          <div className="flex w-full max-w-4xl flex-wrap items-center justify-center gap-3 rounded-[2rem] bg-[#F5F0EB] p-3 sm:gap-4 sm:p-4 dark:bg-neutral-900/50">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex min-w-36 flex-1 flex-col items-center justify-center rounded-full bg-white px-6 py-3 sm:py-4 dark:bg-neutral-950">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="mt-2 h-3 w-24" />
              </div>
            ))}
          </div>
        </div>

        {/* 4. Skeleton 3-Stage Journey */}
        <div className="mt-24">
          {/* Header Journey */}
          <div className="mb-12 flex flex-col items-center space-y-4 text-center">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-10 w-3/4 max-w-lg lg:h-12" />
            <Skeleton className="h-4 w-full max-w-2xl" />
          </div>

          {/* List Cards */}
          <div className="flex flex-col gap-6 sm:gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-3xl bg-[#F5F0EB] p-6 sm:p-10 dark:bg-neutral-900/40">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  {/* Teks */}
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-3">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="h-8 w-3/4" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </div>
                    <div className="mt-2 flex gap-2">
                      <Skeleton className="h-6 w-24 rounded-full" />
                      <Skeleton className="h-6 w-24 rounded-full" />
                    </div>
                  </div>
                  {/* Gambar */}
                  <Skeleton className="h-64 w-full rounded-xl sm:h-72" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Skeleton Roasting Spectrum */}
        <div className="mt-32">
          <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <Skeleton className="mb-3 h-4 w-32" />
              <Skeleton className="h-10 w-3/4 lg:h-12" />
              <div className="mt-4 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>
            <Skeleton className="h-10 w-64 rounded-full" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex flex-col rounded-[2rem] border border-border/40 bg-background p-6 shadow-sm dark:bg-neutral-900/40">
                <div className="mb-8 flex items-center justify-between">
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <div className="flex gap-1.5">
                    <Skeleton className="h-2 w-2 rounded-full" />
                    <Skeleton className="h-2 w-2 rounded-full" />
                    <Skeleton className="h-2 w-2 rounded-full" />
                  </div>
                </div>
                <Skeleton className="mb-6 aspect-4/3 w-full rounded-3xl" />
                <Skeleton className="mb-2 h-8 w-3/4" />
                <Skeleton className="mb-6 h-4 w-1/2" />
                <div className="space-y-2 border-t border-border/50 pt-5">
                  <div className="flex justify-between"><Skeleton className="h-4 w-16" /><Skeleton className="h-4 w-20" /></div>
                  <div className="flex justify-between"><Skeleton className="h-4 w-16" /><Skeleton className="h-4 w-20" /></div>
                  <div className="flex justify-between"><Skeleton className="h-4 w-16" /><Skeleton className="h-4 w-20" /></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. Skeleton CTA Section */}
        <div className="mt-24 flex flex-col items-center justify-center gap-10 rounded-[2.5rem] bg-[#FBECE6] p-8 sm:p-12 md:flex-row md:gap-16 lg:p-16 dark:bg-neutral-900/40">
          <div className="relative shrink-0">
            <Skeleton className="h-64 w-64 rounded-full border-4 border-white sm:h-72 sm:w-72 dark:border-neutral-800" />
          </div>
          <div className="flex w-full flex-col items-start text-center md:text-left">
            <Skeleton className="mb-4 h-6 w-48 rounded-full" />
            <Skeleton className="mb-4 h-10 w-3/4 lg:h-12" />
            <div className="space-y-2 w-full">
              <Skeleton className="h-4 w-full max-w-xl" />
              <Skeleton className="h-4 w-5/6 max-w-xl" />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Skeleton className="h-12 w-48 rounded-full" />
              <Skeleton className="h-12 w-40 rounded-full" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};