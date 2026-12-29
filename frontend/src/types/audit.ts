export type AuditAction =
  | "UPDATE_SETTINGS"
  | "ENABLE_2FA"
  | "DISABLE_2FA"
  | "CHANGE_PASSWORD"
  | "REVOKE_SESSION"
  | "REVOKE_OTHER_SESSIONS"
  | "UPDATE"
  | "CREATE"
  | "DELETE"
  | "LOGIN"
  | "SECURITY"
  | string;

export type AuditModule =
  | "StoreSettings"
  | "User"
  | "TwoFactor"
  | "Session"
  | "Products"
  | "Category"
  | "Promo"
  | "Review"
  | string;

export type AuditLogEntry = {
  id: string;
  userId: string;
  action: AuditAction;
  entity: AuditModule;
  entityId: string | null;
  meta: {
    changedFields?: string[];
    before?: Record<string, unknown>;
    after?: Record<string, unknown>;
    module?: string;
    target?: string;
    summary?: string;
    ipAddress?: string;
  } | null;
  createdAt: string;
  ipAddress?: string | null;
  user: {
    name: string;
    email: string;
    role?: string;
    avatar?: string | null;
  };
};

export type AuditStats = {
  totalToday: number;
  dataChanges: number;
  securityAlerts: number;
  activeSessions: number;
};

export type AuditStatCardsProps = {
  stats?: Partial<AuditStats>;
  isLoading?: boolean;
  isError?: boolean;
  error?: { message?: string } | null;
};

export type ListAuditParams = {
  entity?: string;
  action?: string;
  search?: string;
  page?: number;
  limit?: number;
};
