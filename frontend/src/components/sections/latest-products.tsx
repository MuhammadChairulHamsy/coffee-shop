"use client";

import { useLatestProducts } from "@/hooks/use-products";
import LatestProductsClient from "./latest-products-client";
import { HomeProductSkeleton } from "@/components/skeletons/home-product-skeleton";

const LatestProducts = () => {
  const { latestProducts, status } = useLatestProducts();

  return (
    <section className="container mx-auto mt-12 lg:mt-32 px-4 mb-20">
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
        <h3 className="text-primary font-bold text-3xl lg:text-5xl tracking-tight">
          Explore the recent products
        </h3>
        <p className="text-muted-foreground font-medium text-sm lg:text-base">
          Our delectable drink options, including classic espresso choices,
          house specialties, fruit smoothies and frozen treats.
        </p>
      </div>

      {/* ✅ Tampilkan Skeleton saat Client Fetching */}
      {status.isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 justify-items-center">
          {Array.from({ length: 4 }).map((_, i) => (
            <HomeProductSkeleton key={i} />
          ))}
        </div>
      ) : status.isError ? (
        <div className="text-center py-20 text-red-500">
          <p>Gagal memuat produk.</p>
        </div>
      ) : (
        <LatestProductsClient products={latestProducts || []} />
      )}
    </section>
  );
};

export default LatestProducts;