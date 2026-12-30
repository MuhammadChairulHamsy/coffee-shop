import type { ReactNode } from "react";

type Props = {
  title: string;
  value: string;
  sub?: string;
  icon?: ReactNode;
  badge?: ReactNode;
  isLoading?: boolean;
};

export function OrderStatCard({ title, value, sub, icon, badge, isLoading }: Props) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
          {title}
        </span>
        <div className="rounded-lg bg-neutral-900 p-2 text-neutral-400">{icon}</div>
      </div>
      <div className="mt-4">
        {isLoading ? (
          <div className="h-8 w-28 animate-pulse rounded bg-neutral-800" />
        ) : (
          <h3 className="text-2xl font-bold text-white">{value}</h3>
        )}
        <div className="mt-1 flex items-center gap-2 text-xs">
          {badge}
          {sub && <span className="text-neutral-500">{sub}</span>}
        </div>
      </div>
    </div>
  );
}