// frontend/schemas/dashboard.schema.ts
import { z } from "zod";

export const dashboardRangeEnum = z.enum(["7d", "30d", "90d"]);
export type DashboardRange = z.infer<typeof dashboardRangeEnum>;

export const revenuePointSchema = z.object({
  date: z.string(),
  revenue: z.number(),
  orders: z.number(),
});

export const dashboardOrderSchema = z.object({
  id: z.string(),
  orderNumber: z.string(),
  customerName: z.string(),
  total: z.number(),
  status: z.string(),
  paymentMethod: z.string(),
  paymentStatus: z.string(),
  createdAt: z.string(),
  itemsSummary: z.string(),
});

export const dashboardOverviewSchema = z.object({
  range: dashboardRangeEnum,
  stats: z.object({
    todayRevenue: z.number(),
    todayOrders: z.number(),
    rangeRevenue: z.number(),
    rangeOrders: z.number(),
  }),
  statusBreakdown: z.record(z.string(), z.number()),
  revenueSeries: z.array(revenuePointSchema),
  latestOrders: z.array(dashboardOrderSchema),
});

export type DashboardOverview = z.infer<typeof dashboardOverviewSchema>;