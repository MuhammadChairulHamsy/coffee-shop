"use client";

import * as React from "react";
import { useAuditLogs } from "@/hooks/use-audit-logs";
import { AuditToolbar } from "../components/audit/audit-toolbar";
import { AuditSummaryCards } from "../components/audit/audit-summary-cards";
import { AuditLogTable } from "../components/audit/audit-log-table";
import { AuditPagination } from "../components/audit/audit-pagination";

export default function AuditLogPage() {
  const [search, setSearch] = React.useState("");
  const [moduleFilter, setModuleFilter] = React.useState("all");
  const [actionFilter, setActionFilter] = React.useState("all");
  const [page, setPage] = React.useState(1);
  const limit = 7;

  const { logs, meta, stats, isLoading, isFetching, refetch } = useAuditLogs({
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
      <AuditSummaryCards stats={stats} />

      <AuditToolbar
        search={search}
        onSearch={setSearch}
        moduleFilter={moduleFilter}
        onModuleFilter={setModuleFilter}
        actionFilter={actionFilter}
        onActionFilter={setActionFilter}
        onRefresh={() => refetch()}
        onExport={handleExport}
        isRefreshing={isFetching}
      />

      <AuditLogTable logs={logs} isLoading={isLoading} />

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
