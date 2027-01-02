import type { DashboardRange } from "@/schemas/dashboard.schema";

export const DASHBOARD_RANGE_DAYS: Record<DashboardRange, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 90,
};

export const DASHBOARD_RANGE_LABEL: Record<DashboardRange, string> = {
  "7d": "7 Hari Terakhir",
  "30d": "30 Hari Terakhir",
  "90d": "3 Bulan Terakhir",
};

export const DASHBOARD_RANGE_OPTIONS: {
  value: DashboardRange;
  label: string;
}[] = [
  { value: "7d", label: DASHBOARD_RANGE_LABEL["7d"] },
  { value: "30d", label: DASHBOARD_RANGE_LABEL["30d"] },
  { value: "90d", label: DASHBOARD_RANGE_LABEL["90d"] },
];

/**
 * Hitung start & end (ISO) berdasarkan range.
 * end = sekarang, start = sekarang - (days - 1)
 */
export function getDashboardDateRange(range: DashboardRange): {
  startDate: string;
  endDate: string;
} {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - (DASHBOARD_RANGE_DAYS[range] - 1));

  return {
    startDate: start.toISOString(),
    endDate: end.toISOString(),
  };
}