import type { ReviewStatus } from "@/schemas/review.schema";

export const REVIEW_STATUS_OPTIONS: { value: ReviewStatus | "all"; label: string }[] = [
  { value: "all", label: "Status: Semua" },
  { value: "published", label: "Dipublikasikan" },
  { value: "hidden", label: "Disembunyikan" },
];

export const REVIEW_SORT_OPTIONS = [
  { value: "newest", label: "Urutan: Terbaru" },
  { value: "oldest", label: "Urutan: Terlama" },
] as const;

export const REVIEW_RATING_OPTIONS = [
  { value: "all", label: "Rating: Semua Bintang" },
  { value: "5", label: "Rating: 5 Bintang" },
  { value: "4", label: "Rating: 4 Bintang" },
  { value: "3", label: "Rating: 3 Bintang" },
  { value: "2", label: "Rating: 2 Bintang" },
  { value: "1", label: "Rating: 1 Bintang" },
] as const;

export type ReviewSortFilter = (typeof REVIEW_SORT_OPTIONS)[number]["value"];
export type ReviewRatingFilter = (typeof REVIEW_RATING_OPTIONS)[number]["value"];