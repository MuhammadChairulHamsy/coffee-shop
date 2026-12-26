import { User } from "@/schemas/user.schema";
import type { ApiError } from "@/lib/api-error";

export type UserStatCardsProps = {
  stats?: {
    totalUsers: number;
    internalStaff: number;
    activeUsers: number;
    pendingVerification: number;
  };
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
};

export type UserStatCardProps = {
  title: string;
  value: string | number;
  sub: string;
  icon: React.ReactNode;
  subColor?: string;
  isLoading?: boolean;
};

export type UserTableProps = {
  users: User[];
  meta?: { totalPages: number; total: number };
  isLoading: boolean;
  isError?: boolean;
  error?: ApiError | null;
  page: number;
  onPageChange: (page: number) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  onSuspend: (user: User) => void;
  selectedIds: string[];
  onSelectOne: (id: string, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onRetry?: () => void;
};

export type UseUserFormProps = {
  open: boolean;
  user?: User | null;
  onSuccess: () => void;
};

export type UserFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User | null;
};

export type MeResponse = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: string;
  status: string;
  emailVerified: boolean;
  providers: string[];
  hasPassword: boolean;
  twoFactorEnabled: boolean;
};
