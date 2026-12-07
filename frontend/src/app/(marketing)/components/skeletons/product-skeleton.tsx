import { Skeleton } from "@/components/ui/skeleton";

export const ProductSkeleton = () => {
  return (
    <section className="container mx-auto mt-10 mb-20 lg:mt-20">
      
      {/* 1. Skeleton Breadcrumb */}
      <div className="mb-8 mx-2 flex items-center gap-2">
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-3 w-3 rounded-full" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-3 w-3 rounded-full" />
        <Skeleton className="h-4 w-48" />
      </div>

      {/* 2. Skeleton Header (Badge, Title, Description) */}
      <div className="flex flex-col mb-12 mx-2 gap-5 lg:mb-5 lg:flex-col">
        {/* Badge */}
        <Skeleton className="h-7 w-64 max-w-full rounded-full" />
        
        {/* Title (2 baris) */}
        <div className="space-y-3">
          <Skeleton className="h-8 w-3/4 lg:h-12 xl:h-16 rounded-xl" />
          <Skeleton className="h-8 w-1/2 lg:h-12 xl:h-16 rounded-xl" />
        </div>
        
        {/* Description (2 baris) */}
        <div className="space-y-2 mt-2">
          <Skeleton className="h-4 w-full max-w-2xl" />
          <Skeleton className="h-4 w-5/6 max-w-xl" />
        </div>
      </div>

      {/* 3. Filter Tabs Skeleton */}
      <div className="mb-12 flex flex-wrap justify-center gap-2 md:gap-3">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-9 w-28 rounded-full" />
        ))}
      </div>

      {/* 4. Grid Product Cards Skeleton */}
      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 border border-border/40 p-5 rounded-3xl w-full max-w-[320px] bg-background"
          >
            {/* Image Skeleton */}
            <Skeleton className="w-full aspect-square rounded-2xl bg-muted/60" />
            
            {/* Text Skeleton */}
            <div className="space-y-2">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-5 w-1/3 mt-2" />
            </div>

            {/* Buttons Skeleton */}
            <div className="flex items-center gap-3 pt-4 border-t border-border/40 mt-auto">
              <Skeleton className="h-10 flex-1 rounded-xl" />
              <Skeleton className="h-10 w-10 shrink-0 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};