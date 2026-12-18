"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download, Plus, Search } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { useReviews, useReviewStats } from "@/hooks/use-reviews";
import { useReviewUI } from "@/hooks/use-review-ui";
import {} from "../components/reviews/review-stat-cards";
import {
  REVIEW_STATUS_OPTIONS,
  REVIEW_SORT_OPTIONS,
} from "@/constants/review-filters";
import { FilterSelect } from "../components/filter-select";
import { ReviewTable } from "../components/reviews/review-table";
import { ReviewStatCards } from "../components/reviews/review-stat-cards";

export default function ReviewsPage() {
  const ui = useReviewUI();
  const debouncedSearch = useDebounce(ui.search, 300);

  const { reviews, meta, status, error, refetch } = useReviews({
    page: ui.page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: ui.statusFilter === "all" ? undefined : ui.statusFilter,
    sort: ui.sortFilter,
  });

  const { stats, isLoading: isLoadingStats } = useReviewStats();

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.statusFilter, ui.sortFilter]);

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-50">
            Ulasan Pelanggan
          </h1>
          <p className="text-sm text-neutral-400">
            Pantau rating produk, urutan baik atau rasa cupping pelanggan, dan
            moderasi ulasan.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          <Button
            variant="outline"
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            <Download className="mr-2 size-4" /> Export Ulasan
          </Button>
          <Button className="cursor-pointer bg-white text-black hover:bg-neutral-200">
            <Plus className="mr-2 size-4" /> Moderasi Ulasan
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <ReviewStatCards stats={stats} isLoading={isLoadingStats} />

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            value={ui.search}
            onChange={(e) => ui.setSearch(e.target.value)}
            placeholder="Cari nama pelanggan, produk kopi, atau isi ulasan..."
            className="h-10 w-full rounded-lg border border-neutral-800 bg-[#0A0A0A] pl-9 pr-4 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none focus:ring-1 focus:ring-neutral-600"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterSelect
            value={ui.sortFilter}
            onValueChange={ui.setSortFilter}
            options={REVIEW_SORT_OPTIONS}
            indicator="sort"
          />
          <FilterSelect
            value={ui.statusFilter}
            onValueChange={ui.setStatusFilter}
            options={REVIEW_STATUS_OPTIONS}
            indicator="chevron"
          />
        </div>
      </div>

      {/* Table */}
      <ReviewTable
        reviews={reviews}
        meta={meta}
        isLoading={status.isLoading}
        isError={status.isError}
        error={error}
        page={ui.page}
        onPageChange={ui.setPage}
        onDelete={ui.handleDelete}
        selectedIds={ui.selectedIds}
        onSelectOne={ui.handleSelectOne}
        onSelectAll={(checked) => ui.handleSelectAll(reviews, checked)}
      />
    </div>
  );
}
