"use client";

import * as React from "react";
import { useAuditLogs, useAuditStats } from "@/hooks/use-audit-logs";
import { useAuditUI } from "@/hooks/use-audit-ui";
import { useDebounce } from "@/hooks/use-debounce";
import { Button } from "@/components/ui/button";
import { Download, Loader2, RefreshCw } from "lucide-react";
import { AuditStatCards } from "../components/audit/audit-stat-cards";
import { AuditToolbar } from "../components/audit/audit-toolbar";
import { AuditLogTable } from "../components/audit/audit-log-table";
import { AuditPagination } from "../components/audit/audit-pagination";
import { AuditLogDetailModal } from "../components/audit/audit-log-detail-modal";

export default function AuditLogPage() {
  const ui = useAuditUI();
  const { stats, isLoading: isLoadingStats } = useAuditStats();

  const debouncedSearch = useDebounce(ui.search, 300);

  const { logs, meta, status, error, refetch } = useAuditLogs({
    search: debouncedSearch || undefined,
    entity: ui.moduleFilter === "all" ? undefined : ui.moduleFilter,
    action: ui.actionFilter === "all" ? undefined : ui.actionFilter,
    page: ui.page,
    limit: 7,
  });

  React.useEffect(() => {
    ui.setPage(1);
  }, [debouncedSearch, ui.moduleFilter, ui.actionFilter]);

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
            variant="outline"
            size="sm"
            onClick={ui.handleExport}
            disabled={ui.isExporting}
            className="border-neutral-800 bg-[#0A0A0A] text-neutral-300 hover:bg-neutral-800"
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
            onClick={() => refetch()}
            disabled={status.isFetching}
            className="bg-white text-black hover:bg-neutral-200"
          >
            <RefreshCw
              className={`mr-2 size-3.5 ${status.isFetching ? "animate-spin" : ""}`}
            />
            Refresh Log
          </Button>
        </div>
      </div>

      <AuditStatCards stats={stats} isLoading={isLoadingStats} />

      <AuditToolbar
        search={ui.search}
        onSearch={ui.setSearch}
        moduleFilter={ui.moduleFilter}
        onModuleFilter={ui.setModuleFilter}
        actionFilter={ui.actionFilter}
        onActionFilter={ui.setActionFilter}
      />

      <AuditLogTable
        logs={logs}
        meta={meta}
        isLoading={status.isLoading}
        isError={status.isError}
        error={error}
        onRetry={refetch}
        onDetail={ui.handleViewDetail}
      />

      <AuditPagination
        page={meta?.page ?? ui.page}
        totalPages={meta?.totalPages ?? 1}
        total={meta?.total ?? logs.length}
        limit={meta?.limit ?? 7}
        onChange={ui.setPage}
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