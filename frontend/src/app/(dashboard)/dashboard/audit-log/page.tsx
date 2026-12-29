"use client";

import * as React from "react";
import { useAuditLogs, useAuditStats } from "@/hooks/use-audit-logs";
import { Button } from "@/components/ui/button";
import { Download, RefreshCw } from "lucide-react";
import { AuditStatCards } from "../components/audit/audit-stat-cards";
import { AuditToolbar } from "../components/audit/audit-toolbar";
import { AuditLogTable } from "../components/audit/audit-log-table";
import { AuditPagination } from "../components/audit/audit-pagination";

export default function AuditLogPage() {
  const { stats, isLoading: isLoadingStats } = useAuditStats();
  const [search, setSearch] = React.useState("");
  const [moduleFilter, setModuleFilter] = React.useState("all");
  const [actionFilter, setActionFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const limit = 7;

  const { logs, meta, status, error, refetch } = useAuditLogs({
    search: search || undefined,
    entity: moduleFilter === "all" ? undefined : moduleFilter,
    action: actionFilter === "all" ? undefined : actionFilter,
    page,
    limit,
  });

  // Reset ke halaman 1 saat filter berubah
  React.useEffect(() => {
    setPage(1);
  }, [search, moduleFilter, actionFilter]);

  const handleExport = () => {
    const params = new URLSearchParams();
    if (moduleFilter !== "all") params.set("entity", moduleFilter);
    if (actionFilter !== "all") params.set("action", actionFilter);
    if (search) params.set("search", search);
    window.open(`/api/audit-logs/export?${params.toString()}`, "_blank");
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
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="border-neutral-800 bg-[#0A0A0A] text-neutral-300 hover:bg-neutral-800"
          >
            <Download className="mr-2 size-3.5" /> Export Log CSV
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

      {/* Summary Cards */}
      <AuditStatCards stats={stats} isLoading={isLoadingStats} />

      {/* Filter Toolbar */}
      <AuditToolbar
        search={search}
        onSearch={setSearch}
        moduleFilter={moduleFilter}
        onModuleFilter={setModuleFilter}
        actionFilter={actionFilter}
        onActionFilter={setActionFilter}
      />

      {/* Table */}
      <AuditLogTable
        logs={logs}
        meta={meta}
        isLoading={isLoading}
        isError={status.isError}
        error={error}
      />

      {/* Pagination */}
      <AuditPagination
        page={meta?.page ?? page}
        totalPages={meta?.totalPages ?? 1}
        total={meta?.total ?? logs.length}
        limit={meta?.limit ?? limit}
        onChange={setPage}
      />
    </div>
  );
}
