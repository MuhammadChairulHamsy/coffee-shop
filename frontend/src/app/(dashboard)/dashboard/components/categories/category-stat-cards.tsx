"use client";

import { FolderTree, ShoppingBag, Sparkles, AlertTriangle } from "lucide-react";
import type { CategoryStats } from "@/schemas/category.schema";
import { CategoryStatCard } from "./category-stat-card"; 

type CategoryStatCardsProps = {
  categories: CategoryStats[];
  isLoading?: boolean;
};

export function CategoryStatCards({ categories, isLoading }: CategoryStatCardsProps) {
  // 1. Loading State
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-32 animate-pulse rounded-xl border border-neutral-800 bg-neutral-900/50"
          />
        ))}
      </div>
    );
  }

  // 2. Empty State
  if (categories.length === 0) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900/50 text-sm text-neutral-500">
        Belum ada data kategori.
      </div>
    );
  }

  // 3. Kalkulasi Data
  const totalCategories = categories.length;
  const activeProducts = categories.reduce((acc, cat) => acc + cat.productCount, 0);
  const emptyCategories = categories.filter((c) => c.productCount === 0).length;
  
  const topCategory = categories.reduce(
    (prev, current) => (prev.productCount > current.productCount ? prev : current),
    categories[0]
  );

  // 4. Render UI
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      <CategoryStatCard
        label="TOTAL CATEGORIES"
        value={`${totalCategories} Categories`}
        description="Based on current data"
        icon={FolderTree}
      />
      <CategoryStatCard
        label="ACTIVE PRODUCTS"
        value={`${activeProducts} Products`}
        description={`Across ${totalCategories} categories`}
        icon={ShoppingBag}
      />
      <CategoryStatCard
        label="TOP PERFORMING"
        value={topCategory?.name || "—"}
        description={`${topCategory?.productCount || 0} items listed`}
        icon={Sparkles}
        iconColor="text-amber-400"
      />
      <CategoryStatCard
        label="ZERO INVENTORY"
        value={`${emptyCategories} Category`}
        description={
          emptyCategories > 0 ? "Empty category found" : "All categories have products"
        }
        icon={AlertTriangle}
        iconColor="text-orange-500"
        descriptionColor={emptyCategories > 0 ? "text-orange-400" : "text-emerald-500"}
      />
    </div>
  );
}