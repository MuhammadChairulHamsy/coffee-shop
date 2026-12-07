import { ProductSkeleton } from "@/components/skeletons/product-skeleton";

export default function HomeLoading() {
  return (
    <div className="flex w-full flex-col overflow-hidden">
      {/* 1. Skeleton Hero Section */}
      <section className="container mx-auto flex min-h-[90vh] items-center px-4 md:px-10 lg:mt-0">
        <div className="flex w-full flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8 xl:gap-16">
          
          {/* Teks Hero Skeleton */}
          <div className="z-10 mt-10 flex w-full flex-col space-y-5 lg:mt-0 lg:w-[55%] lg:space-y-6 xl:w-[60%]">
            {/* Judul Besar */}
            <div className="h-20 w-3/4 animate-pulse rounded-2xl bg-muted/60 sm:h-24 lg:h-32 xl:h-36" />
            {/* Subjudul */}
            <div className="h-10 w-1/2 animate-pulse rounded-xl bg-muted/60 sm:h-12 lg:h-14" />
            {/* Deskripsi */}
            <div className="space-y-3 pt-4">
              <div className="h-4 w-full max-w-3xl animate-pulse rounded bg-muted/60" />
              <div className="h-4 w-5/6 max-w-3xl animate-pulse rounded bg-muted/60" />
              <div className="h-4 w-4/6 max-w-3xl animate-pulse rounded bg-muted/60" />
            </div>
            {/* Tombol */}
            <div className="flex gap-4 pt-4">
              <div className="h-14 w-48 animate-pulse rounded-2xl bg-muted/60" />
              <div className="h-14 w-40 animate-pulse rounded-2xl bg-muted/60" />
            </div>
            {/* Stats */}
            <div className="flex gap-12 pt-6">
              <div className="flex flex-col gap-2">
                <div className="h-3 w-20 animate-pulse rounded bg-muted/60" />
                <div className="h-6 w-16 animate-pulse rounded bg-muted/60" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="h-3 w-20 animate-pulse rounded bg-muted/60" />
                <div className="h-6 w-16 animate-pulse rounded bg-muted/60" />
              </div>
            </div>
          </div>

          {/* Gambar Hero Skeleton */}
          <div className="flex w-full justify-center lg:w-[45%] lg:justify-end xl:w-[40%]">
            <div className="aspect-square w-[90%] max-w-sm animate-pulse rounded-full bg-muted/60 sm:w-[80%] lg:max-w-2xl xl:max-w-4xl" />
          </div>

        </div>
      </section>

      {/* 2. Skeleton Section Produk Terbaru */}
      <section className="container mx-auto mt-12 mb-20 px-4 lg:mt-32">
        {/* Header Produk */}
        <div className="mx-auto mb-12 flex max-w-2xl flex-col items-center space-y-4 text-center">
          <div className="h-10 w-3/4 animate-pulse rounded-xl bg-muted/60 lg:h-14" />
          <div className="h-4 w-full animate-pulse rounded bg-muted/60" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-muted/60" />
        </div>

        {/* Grid Produk Skeleton */}
        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductSkeleton key={i} />
          ))}
        </div>
      </section>
    </div>
  );
}