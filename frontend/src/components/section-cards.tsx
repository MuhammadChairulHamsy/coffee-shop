"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { DashboardOverview } from "@/schemas/dashboard.schema";
import { buildDashboardCards } from "@/lib/dashboard-cards";

type Props = {
  overview?: DashboardOverview;
  isLoading?: boolean;
};

export function SectionCards({ overview, isLoading }: Props) {
  const cards = buildDashboardCards(overview);

  return (
    <div className="grid grid-cols-1 gap-4 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <Card
            key={c.id}
            className="rounded-2xl border-2 bg-card p-5 shadow-lg shadow-black/10"
          >
            <CardHeader className="gap-1 p-0">
              <CardDescription className="text-[11px] font-medium uppercase tracking-wider text-card-foreground">
                {c.title}
              </CardDescription>
              <CardTitle className="text-3xl font-bold tabular-nums text-card-foreground">
                {isLoading ? "..." : c.value}
              </CardTitle>
              <CardAction>
                <div className="flex size-9 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                  <Icon className="size-4" />
                </div>
              </CardAction>
            </CardHeader>
            <CardFooter className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
              <Badge
                variant="outline"
                className="rounded-full border-border text-xs"
              >
                {c.badge}
              </Badge>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}