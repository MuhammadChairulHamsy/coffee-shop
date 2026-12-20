import type { ApiError } from "@/lib/api-error";
import type { Review } from "@/schemas/review.schema";

export type ReviewTableProps = {
  reviews: Review[];
  meta?: { page: number; limit: number; total: number; totalPages: number };
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
  page: number;
  onPageChange: (page: number) => void;
  onReply?: (review: Review) => void;
  onDetail?: (review: Review) => void;
  selectedIds?: number[];
  onSelectOne?: (id: number, checked: boolean) => void;
  onSelectAll?: (checked: boolean) => void;
  onRetry?: () => void;
};

export type ReviewStatCardsProps = {
  stats?: {
    averageRating: number;
    totalReviews: number;
    pendingReplies: number;
  };
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
};

export type ReviewStatCardProps = {
  title: string;
  value: string | number;
  sub: string;
  icon: React.ReactNode;
  isWarning?: boolean;
  isLoading?: boolean;
};
