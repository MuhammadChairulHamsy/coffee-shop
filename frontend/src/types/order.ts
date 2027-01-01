import type { Order, OrderStats } from "@/schemas/order.schema";
import type { ApiError } from "@/lib/api-error";


export type OrderStatCardProps = {
  title: string;
  value: string | number;
  sub?: string;
  icon?: React.ReactNode;
  subColor?: string;
  badge?: React.ReactNode;
  isLoading?: boolean;
};

export type OrderStatCardsProps = {
  stats?: OrderStats;
  isLoading?: boolean;
  isError?: boolean;
  error?: ApiError | null;
};

export type UpdateOrderStatusInput = {
  order: Order;
  status?: string;
  paymentStatus?: string;
  trackingNumber?: string;
};

export type OrderTableProps = {
  orders: Order[];
  meta?: { total: number; totalPages: number };
  page: number;
  onPageChange: (page: number) => void;
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
  onRetry?: () => void;
  onDetail: (order: Order) => void;
  onPrint?: (order: Order) => void;
  onMore?: (order: Order) => void;
  onUpdateStatus?: (order: Order, status: string) => void;
  onMarkPaid?: (order: Order) => void;
  onCancelOrder?: (order: Order) => void;
};

export type OrderRowProps = {
  order: Order;
  onDetail: (order: Order) => void;
  onPrint?: (order: Order) => void;
  onMore?: (order: Order) => void;
  isPrinting?: boolean;
  onUpdateStatus?: (order: Order, status: string) => void;
  onMarkPaid?: (order: Order) => void;
  onCancelOrder?: (order: Order) => void;
};


