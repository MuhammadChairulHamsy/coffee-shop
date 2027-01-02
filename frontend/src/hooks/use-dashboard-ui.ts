"use client";

import * as React from "react";
import { toast } from "sonner";
import { dashboardService } from "@/services/dashboard.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { getDashboardDateRange } from "@/lib/dashboard-range";
import type { DashboardRange } from "@/schemas/dashboard.schema";

export function useDashboardUI(initial: DashboardRange = "7d") {
  const [range, setRange] = React.useState<DashboardRange>(initial);
  const [isExporting, setIsExporting] = React.useState(false);

  const { startDate, endDate } = React.useMemo(
    () => getDashboardDateRange(range),
    [range],
  );

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const blob = await dashboardService.exportCsv(range);
      downloadBlob(
        blob,
        `Dashboard_Rekap_${getTodayDateString()}.csv`,
      );
      toast.success("Rekap dashboard berhasil diekspor");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Gagal mengekspor rekap dashboard",
      );
    } finally {
      setIsExporting(false);
    }
  };

  return {
    range,
    setRange,
    startDate,
    endDate,
    isExporting,
    handleExport,
  };
}