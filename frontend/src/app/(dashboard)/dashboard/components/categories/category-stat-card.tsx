import * as React from "react";
import { cn } from "@/lib/utils";
import type { CategoryStatItemProps } from "@/types/category";

export function CategoryStatCard({
  label,
  value,
  description,
  icon: Icon,
  iconColor = "text-neutral-400",
  descriptionColor = "text-neutral-500",
}: CategoryStatItemProps) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-neutral-900/50 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider text-neutral-400">
          {label}
        </span>
        <Icon className={cn("size-5", iconColor)} />
      </div>
      
      <div className="mt-3">
        <h3 className="text-2xl font-bold tracking-tight text-white">
          {value}
        </h3>
      </div>
      
      <div className="mt-2">
        <p className={cn("text-xs font-medium", descriptionColor)}>
          {description}
        </p>
      </div>
    </div>
  );
}