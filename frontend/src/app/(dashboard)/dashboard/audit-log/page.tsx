"use client";

import * as React from "react";
import { useAuditLogs, useAuditStats } from "@/hooks/use-audit-logs";
import { useAuditUI } from "@/hooks/use-audit-ui";
import { useDebounce } from "@/hooks/use-debounce";
import { Button } from "@/components/ui/button";
import { Download, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { AuditStatCards } from "../components/audit/audit-stat-cards";
import { AuditLogTable } from "../components/audit/audit-log-table";
import { AuditLogDetailModal } from "../components/audit/audit-log-detail-modal";
import { FilterSelect } from "../components/filter-select";
import { SearchBar } from "../components/search-bar";
import {
  AUDIT_ACTION_OPTIONS,
  AUDIT_MODULE_OPTIONS,
  AUDIT_RANGE_OPTIONS,
} from "@/constants/audit-filter";

export default function AuditLogPage() {
  const ui = useAuditUI();
  const { stats, status: statsStatus, refetch: refetchStats } = useAuditStats();

  const debouncedSearch = useDebounce(ui.search, 300);

  const { logs, meta, status, error, refetch } = useAuditLogs({
    page: ui.page,
    limit: 7,
    search: debouncedSearch || undefined,
    entity: ui.moduleFilter === "all" ? undefined : ui.moduleFilter,
    action: ui.actionFilter === "all" ? undefined : ui.actionFilter,
    range: ui.rangeFilter === "all" ? undefined : ui.rangeFilter,
  });

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.moduleFilter, ui.actionFilter, ui.rangeFilter]);

  const isRefreshing = status.isFetching || statsStatus.isFetching;
  const isLoading = statsStatus.isLoading;

  const handleRefresh = () => {
    refetch();
    refetchStats();
  };

  return (
    <div className="space-y-5 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-50">
            Audit Log
          </h1>
          <p className="text-sm text-neutral-400">
            Pantau riwayat aktivitas sistem, perubahan data, dan log keamanan
            tim roastery secara real-time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={ui.handleExport}
            disabled={ui.isExporting}
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            {ui.isExporting ? (
              <Loader2 className="mr-2 size-3.5 animate-spin" />
            ) : (
              <Download className="mr-2 size-3.5" />
            )}
            {ui.isExporting ? "Mengekspor..." : "Export Log CSV"}
          </Button>
          <Button
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="cursor-pointer bg-white text-black hover:bg-neutral-200"
          >
            <RefreshCw
              className={`mr-2 size-3.5 ${isRefreshing ? "animate-spin" : ""}`}
            />
            Refresh Log
          </Button>
        </div>
      </div>

      <AuditStatCards stats={stats} isLoading={isLoading} />

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full max-w-md flex-1">
          <SearchBar
            value={ui.search}
            onChange={ui.setSearch}
            placeholder="Cari nama pengguna, aktivitas, atau alamat IP..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect
            value={ui.moduleFilter}
            onValueChange={ui.setModuleFilter}
            options={AUDIT_MODULE_OPTIONS}
            indicator="chevron"
          />
          <FilterSelect
            value={ui.actionFilter}
            onValueChange={ui.setActionFilter}
            options={AUDIT_ACTION_OPTIONS}
            indicator="chevron"
          />
          <FilterSelect
            value={ui.rangeFilter}
            onValueChange={ui.setRangeFilter}
            options={AUDIT_RANGE_OPTIONS}
            indicator="chevron"
          />
        </div>
      </div>

      <AuditLogTable
        logs={logs}
        meta={meta}
        isLoading={status.isLoading}
        isError={status.isError}
        error={error}
        page={ui.page}
        onPageChange={ui.setPage}
        onRetry={refetch}
        onDetail={ui.handleViewDetail}
      />

      {ui.selectedLog && (
        <AuditLogDetailModal
          entry={ui.selectedLog}
          open={!!ui.selectedLog}
          onClose={ui.handleCloseDetail}
        />
      )}
    </div>
  );
}
