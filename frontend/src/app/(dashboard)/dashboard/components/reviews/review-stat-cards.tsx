"use client";

import { Star, MessageSquare, TrendingUp, AlertCircle } from "lucide-react";
import { ReviewStatCard } from "./review-stat-card";
import type { ReviewStatCardsProps } from "@/types/review";
import { ReviewStatCardSkeleton } from "./review-stat-card-skeleton";

export function ReviewStatCards({
  stats,
  isLoading,
  isError,
  error,
}: ReviewStatCardsProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <ReviewStatCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-32 items-center justify-center rounded-xl border border-rose-900/50 bg-rose-950/20 px-6 text-sm text-rose-400">
        <AlertCircle className="mr-2 size-4" />
        Gagal memuat ringkasan ulasan. {error?.message}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <ReviewStatCard
        title="Rata-Rata Rating"
        value={`${stats?.averageRating.toFixed(2) ?? "0.00"} / 5.0`}
        sub={`Berdasarkan ${stats?.totalReviews ?? 0} ulasan terverifikasi`}
        icon={<Star className="size-5 fill-amber-500" />}
      />
      <ReviewStatCard
        title="Total Ulasan Masuk"
        value={`${stats?.totalReviews ?? 0} Ulasan`}
        sub="+38 ulasan minggu ini"
        icon={<MessageSquare className="size-5" />}
      />
      <ReviewStatCard
        title="Menunggu Balasan"
        value={`${stats?.pendingReplies ?? 0} Ulasan`}
        sub="Perlu respons tim rostery"
        icon={<TrendingUp className="size-5" />}
        isWarning
      />
    </div>
  );
}
