"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2, Plus, Search, Sparkles, Trash2 } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { useAutoModerateReviews, useReviews, useReviewStats } from "@/hooks/use-reviews";
import { useReviewUI } from "@/hooks/use-review-ui";
import {} from "../components/reviews/review-stat-cards";
import {
  REVIEW_STATUS_OPTIONS,
  REVIEW_SORT_OPTIONS,
  REVIEW_RATING_OPTIONS,
} from "@/constants/review-filters";
import { FilterSelect } from "../components/filter-select";
import { ReviewTable } from "../components/reviews/review-table";
import { ReviewStatCards } from "../components/reviews/review-stat-cards";
import { SearchBar } from "../components/search-bar";
import { BulkDeleteDialog } from "../components/reviews/bulk-delete-dialog";
import { ReviewDeleteDialog } from "../components/reviews/review-delete-dialog";
import { ReviewReplyDialog } from "../components/reviews/review-reply-dialog";
import { ReviewDetailDialog } from "../components/reviews/review-detail-dialog";
import { toast } from "sonner";

export default function ReviewsPage() {
  const ui = useReviewUI();
  const debouncedSearch = useDebounce(ui.search, 300);

  const { reviews, meta, status, error, refetch } = useReviews({
    page: ui.page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: ui.statusFilter === "all" ? undefined : ui.statusFilter,
    sort: ui.sortFilter,
    rating: ui.ratingFilter === "all" ? undefined : Number(ui.ratingFilter),
  });

  const { stats, isLoading: isLoadingStats } = useReviewStats();
   const autoModerateMutation = useAutoModerateReviews();

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch,  ui.statusFilter, ui.sortFilter, ui.ratingFilter]);

   const handleAutoModerate = async () => {
    if (!window.confirm("Sembunyikan semua ulasan dengan rating di bawah 3?")) return;
    try {
      const result = await autoModerateMutation.mutateAsync(3);
      toast.success(`${result.hiddenCount} ulasan berhasil disembunyikan`);
      refetch();
    } catch (error) {
      toast.error("Gagal menjalankan moderasi otomatis");
    }
  };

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
            onClick={ui.handleExport}
            disabled={ui.isExporting}
            variant="outline"
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            {ui.isExporting ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <Download className="mr-2 size-4" />
            )}
            {ui.isExporting ? "Mengekspor..." : "Export Ulasan"}
          </Button>
          <Button
            onClick={handleAutoModerate}
            disabled={autoModerateMutation.isPending}
            className="cursor-pointer bg-white text-black hover:bg-neutral-200"
          >
            <Sparkles className="mr-2 size-4" />
            {autoModerateMutation.isPending ? "Memproses..." : "Moderasi Otomatis"}
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <ReviewStatCards stats={stats} isLoading={isLoadingStats} />

      {/* Filter Bar */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Cari nama pelanggan, produk kopi, atau isi ulasan..."
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterSelect
            value={ui.ratingFilter}
            onValueChange={ui.setRatingFilter}
            options={REVIEW_RATING_OPTIONS}
            indicator="chevron"
            className="h-10 rounded-lg border-neutral-800 bg-[#0A0A0A] text-xs"
          />
          <FilterSelect
            value={ui.statusFilter}
            onValueChange={ui.setStatusFilter}
            options={REVIEW_STATUS_OPTIONS}
            indicator="chevron"
            className="h-10 rounded-lg border-neutral-800 bg-[#0A0A0A] text-xs"
          />
          <FilterSelect
            value={ui.sortFilter}
            onValueChange={ui.setSortFilter}
            options={REVIEW_SORT_OPTIONS}
            indicator="sort"
            className="h-10 rounded-lg border-neutral-800 bg-[#0A0A0A] text-xs"
          />
        </div>
      </div>

      {ui.selectedIds.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-900/50 bg-emerald-950/30 p-3 px-4 animate-in fade-in slide-in-from-top-2">
          <span className="text-sm text-emerald-400 font-medium">
            {ui.selectedIds.length} Promo dipilih
          </span>
          <div className="flex gap-2">
            <Button
              variant="destructive"
              size="sm"
              onClick={ui.handleBulkDeleteClick}
              className="h-8 cursor-pointer"
            >
              <Trash2 className="mr-2 size-3.5" /> Hapus Terpilih
            </Button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 text-xs text-sidebar-foreground">
        <span>
          Menampilkan {reviews.length} reviews
          {ui.selectedIds.length > 0 && ` · ${ui.selectedIds.length} dipilih`}
        </span>
        {status.isFetching && <span>· Memuat…</span>}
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
        onReply={ui.handleReply}
        onDetail={ui.handleDetail}
        selectedIds={ui.selectedIds}
        onSelectOne={ui.handleSelectOne}
        onSelectAll={(checked) => ui.handleSelectAll(reviews, checked)}
        onRetry={refetch}
      />

      <ReviewReplyDialog
        review={ui.replyingReview}
        open={ui.isReplyOpen}
        onOpenChange={ui.setIsReplyOpen}
      />
      <ReviewDetailDialog
        review={ui.detailingReview}
        open={ui.isDetailOpen}
        onOpenChange={ui.setIsDetailOpen}
        onDeleted={() => refetch()}
      />
      <ReviewDeleteDialog
        review={ui.deletingReview}
        open={ui.isDeleteOpen}
        onOpenChange={(open) => {
          ui.setIsDeleteOpen(open);
        }}
      />

      <BulkDeleteDialog
        open={ui.isBulkDeleteOpen}
        onOpenChange={ui.setIsBulkDeleteOpen}
        count={ui.selectedIds.length}
        onConfirm={() => ui.executeBulkDelete(refetch)}
        isPending={ui.isDeleting}
      />
    </div>
  );
}
