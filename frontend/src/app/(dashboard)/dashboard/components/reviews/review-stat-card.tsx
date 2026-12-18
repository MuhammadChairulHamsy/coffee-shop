import { Skeleton } from "@/components/ui/skeleton";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReviewStatCardProps } from "@/types/review";

export function ReviewStatCard({
  title,
  value,
  sub,
  icon,
  isWarning,
  isLoading,
}: ReviewStatCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#0A0A0A] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          {title}
        </span>
        <div
          className={cn(
            "rounded-full p-2",
            isWarning
              ? "bg-amber-500/10 text-amber-500"
              : "bg-emerald-500/10 text-emerald-500",
          )}
        >
          {icon}
        </div>
      </div>
      <div className="mt-4">
        {isLoading ? (
          <Skeleton className="h-8 w-24 bg-neutral-800" />
        ) : (
          <h3 className="flex items-center gap-2 text-2xl font-bold text-white">
            {value}
            {title.includes("RATING") && (
              <Star className="size-5 fill-amber-400 text-amber-400" />
            )}
          </h3>
        )}
        <p className="mt-1 text-xs font-medium text-neutral-500">{sub}</p>
      </div>
    </div>
  );
}