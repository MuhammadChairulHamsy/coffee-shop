import type { Promo } from "@/schemas/promo.schema";
import { ApiError } from "@/lib/api-error";


export type PromoStatCardsProps = {
  stats?: {
    activePromos: number;
    totalUsage: number;
    totalDiscount: number;
  };
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
};

export type StatCardProps = {
  label: string;
  icon: React.ReactNode;
  isLoading: boolean;
  value: string;
  subtitle: string;
  subtitleColor: string;
};

export type PromoTableProps = {
  promos: Promo[];
  meta?: { totalPages: number; total: number };
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
  page: number;
  onPageChange: (page: number) => void;
  onEdit: (promo: Promo) => void;
  onDelete: (promo: Promo) => void;
  selectedIds?: number[];
  onSelectOne?: (id: number, checked: boolean) => void;
  onSelectAll?: (checked: boolean) => void;
  onRetry?: () => void;
};
  
export type UsePromoFormProps = {
  open: boolean;
  promo?: Promo | null;
  onSuccess: () => void;
};

export type PromoFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  promo?: Promo | null; 
};
