import { ApiError } from "@/lib/api-error";
import type { CategoryStats } from "@/schemas/category.schema";
export type { CategoryStats, ApiError };

export type ListCategoriesQuery = {
  page?: number;
  limit?: number;
  search?: string;
  sort?: string;
};

export type CategoryStatsOverviewProps  = {
  categories: CategoryStats[];
  isLoading?: boolean;
  isError?: boolean; 
  error?: ApiError | null;
};

export type CategoryStatItemProps  = {
  label: string;
  value: string | number;
  description: string;
  icon: React.ElementType;
  iconColor?: string;
  descriptionColor?: string;
};

export type CategoryTableProps = {
  categories: CategoryStats[];
  isLoading?: boolean;
  isError: boolean;
  error: ApiError | null;
  selectedIds: number[];
  onSelectOne: (id: number, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onEdit?: (category: CategoryStats) => void;
  onDelete?: (category: CategoryStats) => void;
  onRetry?: () => void;
};

