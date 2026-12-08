import { Skeleton } from "@/components/ui/skeleton";

export const AboutSkeleton = () => {
  return (
    <section className="mt-0">
      {/* 1. Skeleton Marquee */}
      <div className="w-full overflow-hidden">
        <Skeleton className="h-14 w-full rounded-none" />
      </div>

      <div className="container mt-10 mx-auto px-4 md:px-5 lg:mt-14">
        {/* 2. Skeleton Breadcrumb */}
        <div className="mb-6 flex items-center gap-2">
          <Skeleton className="h-8 w-32 rounded-full" />
          <Skeleton className="h-4 w-3" />
          <Skeleton className="h-8 w-28 rounded-full" />
        </div>

        {/* 3. Skeleton Hero Section */}
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8">
          <div className="flex w-full flex-col justify-start gap-5 lg:w-[55%] lg:pr-8 xl:w-[60%]">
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
              <Skeleton className="aspect-4/5 w-full rounded-md shadow-md" />
            </div>
          </div>
        </div>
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
            <div
              key={i}
              className="flex items-start gap-4 rounded-3xl bg-secondary/20 p-5"
            >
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

      {/* 5. Skeleton Standards (Cards + Banner) */}
      <div className="mt-32">
        <div className="mb-16 flex flex-col items-center text-center">
          <Skeleton className="mb-3 h-4 w-40" />
          <Skeleton className="h-10 w-full max-w-lg lg:h-12" />
          <Skeleton className="mt-4 h-4 w-full max-w-2xl" />
        </div>

        {/* Standards Cards */}
        <div className="container mx-auto px-4 md:px-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center rounded-[2rem] bg-secondary/20 p-8"
            >
              <Skeleton className="mb-6 h-12 w-12 rounded-full" />
              <Skeleton className="mb-3 h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="mt-2 h-4 w-5/6" />
            </div>
          ))}
        </div>

        {/* Banner Direct Farm */}
        <div className="container mx-auto px-4 md:px-5">
          <div className="mt-12 flex flex-col items-center justify-between gap-10 rounded-[2.5rem] bg-secondary/20 p-6 sm:p-10 md:flex-row md:gap-12 lg:p-10">
            <div className="flex flex-col items-start space-y-4 lg:w-1/2">
              <Skeleton className="h-10 w-3/4 lg:h-12" />
              <Skeleton className="h-4 w-full max-w-md" />
              <Skeleton className="h-4 w-5/6 max-w-md" />
              <Skeleton className="mt-4 h-12 w-48 rounded-full" />
            </div>
            <Skeleton className="h-64 w-full rounded-2xl sm:h-72 lg:h-80 lg:w-1/2" />
          </div>
        </div>
      </div>

      {/* 6. Skeleton Meet Roasting Masters */}
      <div className="mt-32 container mx-auto px-4 md:px-5">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-10 w-64 lg:h-12" />
            <Skeleton className="h-4 w-96 max-w-full" />
          </div>
          <Skeleton className="h-5 w-40" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-[2rem] border border-border/40 bg-secondary/20 dark:bg-neutral-900/40"
            >
              <Skeleton className="aspect-4/3 w-full" />
              <div className="p-6 space-y-3">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-5 w-5 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7. Skeleton Testimonial */}
      <div className="mt-32 flex justify-center container mx-auto px-4 md:px-5">
        <div className="relative flex w-full max-w-4xl flex-col items-center gap-6 overflow-hidden rounded-[2rem] bg-secondary/20 p-8 md:flex-row md:p-10">
          <Skeleton className="h-24 w-24 shrink-0 rounded-full md:h-28 md:w-28" />
          <div className="flex flex-col w-full space-y-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-4 w-4 rounded-full" />
              ))}
            </div>
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex items-center gap-3 mt-4">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-4 rounded-full" />
              <Skeleton className="h-4 w-48" />
            </div>
          </div>
        </div>
      </div>

      {/* 8. Skeleton Newsletter */}
      <div className="container mx-auto px-4 md:px-5">
        <div className="relative mt-32 flex flex-col items-center justify-between gap-10 rounded-[2.5rem] bg-secondary/20 py-16 md:flex-row md:px-12 lg:px-20">
          <Skeleton className="hidden h-48 w-48 shrink-0 rounded-full md:block" />
          <div className="flex flex-col items-center w-full space-y-4">
            <Skeleton className="h-10 w-3/4 max-w-md lg:h-12" />
            <Skeleton className="h-4 w-5/6 max-w-md" />
            <Skeleton className="h-4 w-2/3 max-w-md" />
            <Skeleton className="mt-4 h-14 w-full max-w-md rounded-full" />
          </div>
          <Skeleton className="hidden h-40 w-40 shrink-0 rounded-full lg:block" />
        </div>
      </div>
    </section>
  );
};
