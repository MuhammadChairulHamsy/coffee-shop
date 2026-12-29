"use client";

import * as React from "react";
import { auditService } from "@/services/audit.service";
import { downloadBlob, getTodayDateString } from "@/utils/download";
import { toast } from "sonner";
import type { AuditLog } from "@/schemas/audit.schema";
import {
  AuditActionFilter,
  AuditModuleFilter,
  AuditRangeFilter,
} from "@/constants/audit-filter";

export function useAuditUI() {
  const [search, setSearch] = React.useState("");
  const [moduleFilter, setModuleFilter] =
    React.useState<AuditModuleFilter>("all");
  const [actionFilter, setActionFilter] =
    React.useState<AuditActionFilter>("all");
  const [rangeFilter, setRangeFilter] = React.useState<AuditRangeFilter>("24h");
  const [page, setPage] = React.useState(1);
  const [isExporting, setIsExporting] = React.useState(false);

  // modal detail
  const [selectedLog, setSelectedLog] = React.useState<AuditLog | null>(null);

  const handleViewDetail = React.useCallback((log: AuditLog) => {
    setSelectedLog(log);
  }, []);

  const handleCloseDetail = React.useCallback(() => {
    setSelectedLog(null);
  }, []);

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const params = new URLSearchParams();
      if (moduleFilter !== "all") params.set("entity", moduleFilter);
      if (actionFilter !== "all") params.set("action", actionFilter);
      if (rangeFilter !== "all") params.set("range", rangeFilter);
      if (search) params.set("search", search);

      const blob = await auditService.exportLogs(params);
      const filename = `Audit_Log_Coffesy_${getTodayDateString()}.csv`;
      downloadBlob(blob, filename);
      toast.success("Audit log berhasil diekspor");
    } catch (error) {
      console.error("Gagal export:", error);
      toast.error("Gagal mengunduh audit log.");
    } finally {
      setIsExporting(false);
    }
  };

  return {
    search,
    setSearch,
    moduleFilter,
    setModuleFilter,
    actionFilter,
    setActionFilter,
    rangeFilter,
    setRangeFilter,
    page,
    setPage,
    isExporting,
    selectedLog,
    handleExport,
    handleViewDetail,
    handleCloseDetail,
  };
}
