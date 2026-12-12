import { User } from "@/schemas/user.schema";

export type UserStatCardsProps = {
  stats?: {
    totalUsers: number;
    internalStaff: number;
    activeUsers: number;
    pendingVerification: number;
  };
  isLoading: boolean;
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
  page: number;
  onPageChange: (page: number) => void;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
  selectedIds: string[];
  onSelectOne: (id: string, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onSuspend: (user: User) => void;
};
