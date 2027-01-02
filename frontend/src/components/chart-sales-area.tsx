"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { DashboardOverview, DashboardRange } from "@/schemas/dashboard.schema";

const chartConfig = {
  revenue: { label: "Pendapatan", color: "var(--primary)" },
  orders: { label: "Order", color: "var(--chart-2)" },
} satisfies ChartConfig;

type Props = {
  overview?: DashboardOverview;
  range: DashboardRange;
  onRangeChange: (r: DashboardRange) => void;
  isLoading?: boolean;
};

export function ChartSalesArea({ overview, range, onRangeChange, isLoading }: Props) {
  const data = overview?.revenueSeries ?? [];

  return (
    <Card className="@container/card bg-card border">
      <CardHeader>
        <CardTitle>Analisis Pendapatan</CardTitle>
        <CardDescription>Pendapatan & jumlah order per hari</CardDescription>
        <CardAction>
          <ToggleGroup
            multiple={false}
            value={[range]}
            onValueChange={(v) => {
              const next = v[0] as DashboardRange | undefined;
              if (next) onRangeChange(next);
            }}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">3 Bulan</ToggleGroupItem>
            <ToggleGroupItem value="30d">30 Hari</ToggleGroupItem>
            <ToggleGroupItem value="7d">7 Hari</ToggleGroupItem>
          </ToggleGroup>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer config={chartConfig} className="aspect-auto h-80 w-full">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const d = new Date(value);
                return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short" });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent labelFormatter={(v) => new Date(v).toLocaleDateString("id-ID")} indicator="dot" />}
            />
            <Area
              dataKey="revenue"
              type="natural"
              fill="url(#fillRevenue)"
              stroke="var(--color-revenue)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}