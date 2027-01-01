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
