"use client";

import * as React from "react";
import type { Review } from "@/schemas/review.schema";
import type { ReviewStatus } from "@/schemas/review.schema";
import type {
  ReviewRatingFilter,
  ReviewSortFilter,
} from "@/constants/review-filters";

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

  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [deletingReview, setDeletingReview] = React.useState<Review | null>(
    null,
  );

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

  const handleDelete = React.useCallback((review: Review) => {
    setDeletingReview(review);
    setIsDeleteOpen(true);
  }, []);

  const handleReset = React.useCallback(() => {
    setSearch("");
    setStatusFilter("all");
    setRatingFilter("all");
    setSortFilter("newest");
    setPage(1);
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
    handleReset,
    handleDelete,
    isDeleteOpen,
    setIsDeleteOpen,
    deletingReview,
  };
}
