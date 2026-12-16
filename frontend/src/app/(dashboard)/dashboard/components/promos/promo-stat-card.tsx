"use client";

import { Skeleton } from "@/components/ui/skeleton";

type StatCardProps = {
  label: string;
  icon: React.ReactNode;
  isLoading: boolean;
  value: string;
  subtitle: string;
  subtitleColor: string;
};

export function PromoStatCard({
  label,
  icon,
  isLoading,
  value,
  subtitle,
  subtitleColor,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-[#141414] p-5">
      <div className="flex items-center justify-between text-xs text-neutral-400">
        <span className="font-semibold uppercase tracking-wider">{label}</span>
        {icon}
      </div>
      <div className="mt-3">
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-24 bg-neutral-800" />
            <Skeleton className="h-3 w-32 bg-neutral-800" />
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-white">{value}</h3>
            <p className={`mt-1 text-xs ${subtitleColor}`}>{subtitle}</p>
          </>
        )}
      </div>
    </div>
  );
}