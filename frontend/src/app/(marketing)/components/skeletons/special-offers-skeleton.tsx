import { Skeleton } from "@/components/ui/skeleton";

export const SpecialOffersSkeleton = () => {
  return (
    <section className="mt-0">
      <div className="w-full overflow-hidden">
        <Skeleton className="h-14 w-full rounded-none" />
      </div>
      <div className="container mx-auto mt-10 px-4 md:px-5 lg:mt-16">
        {/* 1. Skeleton Header Section */}
        <div className="flex flex-col items-center text-center">
          {/* Countdown Badge */}
          <Skeleton className="mb-6 h-8 w-80 max-w-full rounded-full" />

          {/* Heading */}
          <div className="w-full space-y-3 flex flex-col items-center">
            <Skeleton className="h-12 w-3/4 max-w-lg sm:h-16 lg:h-24" />
          </div>

          {/* Subtitle */}
          <div className="mt-6 w-full space-y-2 flex flex-col items-center">
            <Skeleton className="h-4 w-full max-w-2xl" />
            <Skeleton className="h-4 w-2/3 max-w-xl" />
          </div>

          {/* Filter Tabs */}
          <div className="mt-10 flex w-full flex-wrap items-center justify-center gap-2 md:gap-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-9 w-28 rounded-full" />
            ))}
          </div>
        </div>

        {/* 2. Skeleton Product Grid */}
        <div className="mt-16">
          {/* Info Bar */}
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-4 w-40" />
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col rounded-3xl border border-border/40 bg-background p-4 shadow-sm dark:bg-neutral-900/40"
              >
                {/* Image Container */}
                <Skeleton className="mb-5 aspect-4/3 w-full rounded-2xl" />

                {/* Info Section */}
                <div className="flex flex-1 flex-col">
                  <Skeleton className="mb-2 h-3 w-1/2" />
                  <Skeleton className="mb-1 h-6 w-3/4" />
                  <Skeleton className="mb-4 h-4 w-full" />

                  {/* Harga & Aksi */}
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-baseline gap-2">
                      <Skeleton className="h-6 w-12" />
                      <Skeleton className="h-4 w-8" />
                    </div>
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-8 rounded-full" />
                      <Skeleton className="h-8 w-16 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Skeleton Exclusive Coffee Club */}
        <div className="mt-24 flex flex-col items-center justify-between gap-10 rounded-[2.5rem] bg-[#F4F0EB] p-8 md:flex-row md:gap-12 lg:p-12 dark:bg-neutral-900/40">
          {/* Konten Kiri */}
          <div className="flex w-full flex-col items-start lg:w-1/2 space-y-4">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-10 w-3/4 lg:h-12" />
            <div className="space-y-2 w-full max-w-md">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
            <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 w-full max-w-md">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-5 w-3/4" />
            </div>
            <Skeleton className="mt-4 h-12 w-56 rounded-full" />
          </div>

          {/* Gambar Kanan */}
          <div className="w-full lg:w-1/2">
            <Skeleton className="aspect-4/3 w-full rounded-3xl" />
          </div>
        </div>

        {/* 4. Skeleton Newsletter CTA */}
        <div className="relative mt-12 flex flex-col items-center justify-between gap-8 rounded-[2.5rem] bg-[#FBECE6] p-8 sm:p-12 lg:p-16 md:flex-row dark:bg-[#C06750]/10">
          {/* Gambar Kiri */}
          <Skeleton className="hidden md:block h-40 w-1/4 rounded-2xl shrink-0" />

          {/* Teks & Form Tengah */}
          <div className="flex w-full flex-col items-center text-center space-y-4">
            <Skeleton className="h-10 w-3/4 max-w-md lg:h-12" />
            <Skeleton className="h-4 w-5/6 max-w-sm" />
            <Skeleton className="mt-4 h-14 w-full max-w-md rounded-full" />
          </div>

          {/* Gambar Kanan */}
          <Skeleton className="hidden md:block h-40 w-1/4 rounded-2xl shrink-0" />
        </div>
      </div>
    </section>
  );
};
