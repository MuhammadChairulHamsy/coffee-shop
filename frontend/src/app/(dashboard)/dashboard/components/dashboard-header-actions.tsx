"use client";

import * as React from "react";
import { Calendar, Download, Loader2, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/utils/format";
import {
  DASHBOARD_RANGE_OPTIONS,
} from "@/lib/dashboard-range";
import type { DashboardRange } from "@/schemas/dashboard.schema";

type Props = {
  range: DashboardRange;
  onRangeChange: (range: DashboardRange) => void;
  startDate: string;
  endDate: string;
  onExport: () => void;
  isExporting?: boolean;
};

export function DashboardHeaderActions({
  range,
  onRangeChange,
  startDate,
  endDate,
  onExport,
  isExporting,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Date range picker */}
      <Select
        value={range}
        onValueChange={(v) => {
          if (v) onRangeChange(v as DashboardRange);
        }}
      >
        <SelectTrigger className="h-10 gap-2 rounded-full border-border/60 bg-muted/30 px-4 text-xs font-medium text-sidebar-foreground">
          <Calendar className="size-3.5 text-orange-400" />
          <SelectValue>
            {`${formatDate(startDate)} – ${formatDate(endDate)}`}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="rounded-xl">
          {DASHBOARD_RANGE_OPTIONS.map((o) => (
            <SelectItem key={o.value} value={o.value} className="text-xs">
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Export CSV */}
      <Button
        variant="outline"
        onClick={onExport}
        disabled={isExporting}
        className="h-10 gap-2 rounded-full border-border/60 bg-muted/30 px-4 text-xs font-medium text-sidebar-foreground hover:bg-muted/60"
      >
        {isExporting ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          <Download className="size-3.5" />
        )}
        {isExporting ? "Mengekspor..." : "Export CSV"}
      </Button>

      {/* Filter / settings */}
      <Button
        variant="outline"
        size="icon"
        aria-label="Filter dashboard"
        className="size-10 rounded-full border-border/60 bg-muted/30 text-sidebar-foreground hover:bg-muted/60"
      >
        <SlidersHorizontal className="size-4" />
      </Button>
    </div>
  );
}