import { z } from "zod";

export const auditLogSchema = z.object({
  id: z.string(),
  userId: z.string(),
  action: z.string(),
  entity: z.string(),
  entityId: z.string().nullable(),
  meta: z
    .object({
      changedFields: z.array(z.string()).optional(),
      before: z.record(z.string(), z.unknown()).optional(),
      after: z.record(z.string(), z.unknown()).optional(),
      module: z.string().optional(),
      target: z.string().optional(),
      summary: z.string().optional(),
      ipAddress: z.string().optional(),
    })
    .nullable(),
  ipAddress: z.string().nullable().optional(),
  userAgent: z.string().nullable().optional(),
  createdAt: z.string(),
  user: z.object({
    name: z.string(),
    email: z.string().email(),
    role: z.string().optional(),
    avatar: z.string().nullable().optional(),
  }),
});

export type AuditLog = z.infer<typeof auditLogSchema>;

export const paginatedAuditLogsSchema = z.object({
  data: z.array(auditLogSchema),
  meta: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    totalPages: z.number(),
  }),
  stats: z
    .object({
      totalToday: z.number(),
      dataChanges: z.number(),
      securityAlerts: z.number(),
      activeSessions: z.number(),
    })
    .optional(),
});

export type PaginatedAuditLogs = z.infer<typeof paginatedAuditLogsSchema>;

export const auditStatsSchema = z.object({
  totalToday: z.number(),
  dataChanges: z.number(),
  securityAlerts: z.number(),
  activeSessions: z.number(),
});

export type AuditStats = z.infer<typeof auditStatsSchema>;

export type ListAuditQuery = {
  page?: number;
  limit?: number;
  search?: string;
  entity?: string;
  action?: string;
  range?: "24h" | "7d" | "30d" | "all";
};
