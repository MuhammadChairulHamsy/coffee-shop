import type { ReviewStatus } from "@/schemas/review.schema";

export const REVIEW_STATUS_OPTIONS: { value: ReviewStatus | "all"; label: string }[] = [
  { value: "all", label: "Status: Semua" },
  { value: "published", label: "Dipublikasikan" },
  { value: "hidden", label: "Disembunyikan" },
];

export const REVIEW_SORT_OPTIONS = [
  { value: "rating-desc", label: "Rating: Semua Bintang" },
  { value: "rating-asc", label: "Rating: Terendah" },
  { value: "newest", label: "Urutan: Terbaru" },
  { value: "oldest", label: "Urutan: Terlama" },
] as const;

export type ReviewSortFilter = (typeof REVIEW_SORT_OPTIONS)[number]["value"];