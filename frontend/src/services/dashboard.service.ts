import { apiClient } from "@/utils/api";
import { dashboardOverviewSchema, type DashboardOverview, type DashboardRange } from "@/schemas/dashboard.schema";

export const dashboardService = {
  getOverview: async (range: DashboardRange = "7d"): Promise<DashboardOverview> => {
    const { data } = await apiClient.get("/dashboard/overview", { params: { range } });
    return dashboardOverviewSchema.parse(data.data);
  },
};