"use client";

import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { History } from "lucide-react";
import { auditService } from "@/services/audit.service";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AuditLogTable } from "@/app/(dashboard)/dashboard/components/audit/audit-log-table";

export default function AuditLogPage() {
  const [entity, setEntity] = React.useState("StoreSettings");

  const { data: logs = [], isLoading } = useQuery({
    queryKey: ["audit-logs", entity],
    queryFn: () => auditService.list({ entity, limit: 50 }),
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-neutral-50">
            <History className="size-5" /> Audit Log
          </h1>
          <p className="text-sm text-neutral-400">
            Riwayat perubahan pengaturan dan aksi keamanan.
          </p>
        </div>

        <Select
          value={entity}
          onValueChange={(value) => {
            if (value) setEntity(value);
          }}
        >
          <SelectTrigger className="w-48 border-neutral-800 bg-[#0A0A0A] text-sm text-neutral-200">
            <SelectValue placeholder="Pilih entity" />
          </SelectTrigger>
          <SelectContent className="border-neutral-800 bg-neutral-900">
            <SelectItem value="StoreSettings">Store Settings</SelectItem>
            <SelectItem value="User">User</SelectItem>
            <SelectItem value="TwoFactor">Two Factor</SelectItem>
            <SelectItem value="Session">Session</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <AuditLogTable logs={logs} isLoading={isLoading} />
    </div>
  );
}
