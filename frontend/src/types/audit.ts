export type AuditLogEntry = {
  id: string;
  userId: string;
  action: string;
  entity: string;
  entityId: string | null;
  meta: { changedFields?: string[] } | null;
  createdAt: string;
  user: {
    name: string;
    email: string;
  };
};