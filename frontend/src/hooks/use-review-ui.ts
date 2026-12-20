"use client";

import * as React from "react";
import type { Review } from "@/schemas/review.schema";
import type { ReviewStatus } from "@/schemas/review.schema";
import type {
  ReviewRatingFilter,
  ReviewSortFilter,
} from "@/constants/review-filters";
import { reviewService } from "@/services/review.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { toast } from "sonner";

export function useReviewUI() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<ReviewStatus | "all">(
    "all",
  );
  const [ratingFilter, setRatingFilter] =
    React.useState<ReviewRatingFilter>("all");
  const [sortFilter, setSortFilter] =
    React.useState<ReviewSortFilter>("newest");
  const [page, setPage] = React.useState(1);
  const [selectedIds, setSelectedIds] = React.useState<number[]>([]);

  const [isReplyOpen, setIsReplyOpen] = React.useState(false);
  const [replyingReview, setReplyingReview] = React.useState<Review | null>(
    null,
  );
  const [isDetailOpen, setIsDetailOpen] = React.useState(false);
  const [detailingReview, setDetailingReview] = React.useState<Review | null>(
    null,
  );

  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);

  const [deletingReview, setDeletingReview] = React.useState<Review | null>(
    null,
  );
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [isExporting, setIsExporting] = React.useState(false);

  const handleSelectOne = React.useCallback((id: number, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (reviews: Review[], checked: boolean) => {
      setSelectedIds(checked ? reviews.map((r) => r.id) : []);
    },
    [],
  );

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const blob = await reviewService.exportReviews();
      const filename = `Data_Review_Coffesy_${getTodayDateString()}.csv`;
      downloadBlob(blob, filename);
      toast.success("Data review berhasil diekspor");
    } catch (error) {
      console.error("Gagal export:", error);
      toast.error("Gagal mengunduh data review.");
    } finally {
      setIsExporting(false);
    }
  };

  const executeBulkDelete = async (refetch: () => void) => {
    try {
      setIsDeleting(true);

      await reviewService.deleteMany(selectedIds);

      toast.success(`${selectedIds.length} review berhasil dihapus`);

      setSelectedIds([]);
      setIsBulkDeleteOpen(false);
      refetch();
    } catch (error) {
      console.error(error);
      toast.error("Gagal menghapus promo");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleBulkDeleteClick = React.useCallback(() => {
    setIsBulkDeleteOpen(true);
  }, []);

  const handleReply = React.useCallback((review: Review) => {
    setReplyingReview(review);
    setIsReplyOpen(true);
  }, []);

  const handleDetail = React.useCallback((review: Review) => {
    setDetailingReview(review);
    setIsDetailOpen(true);
  }, []);

  const handleDelete = React.useCallback((review: Review) => {
    setDeletingReview(review);
    setIsDeleteOpen(true);
  }, []);

  return {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    ratingFilter,
    setRatingFilter,
    sortFilter,
    setSortFilter,
    page,
    setPage,
    selectedIds,
    handleSelectOne,
    handleSelectAll,
    isReplyOpen,
    setReplyingReview,
    setIsReplyOpen,
    setIsDetailOpen,
    replyingReview,
    isDetailOpen,
    detailingReview,
    handleDelete,
    isDeleteOpen,
    isBulkDeleteOpen,
    setIsBulkDeleteOpen,
    isDeleting,
    isExporting,
    handleExport,
    executeBulkDelete,
    handleBulkDeleteClick,
    handleReply,
    handleDetail,
    setIsDeleteOpen,
    deletingReview,
  };
}
