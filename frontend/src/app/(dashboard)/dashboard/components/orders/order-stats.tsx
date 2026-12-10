import { Wallet, Package, Flame } from "lucide-react";
import { ORDER_STATS } from "@/constants/orders-data";

export function OrderStats() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {ORDER_STATS.map((stat, index) => {
        const Icon = index === 0 ? Wallet : index === 1 ? Package : Flame;
        return (
          <div
            key={stat.title}
            className="flex flex-col justify-between rounded-2xl border border-border/40 bg-[#1A1A1A] p-5 shadow-sm dark:bg-neutral-900/60"
          >
            <div className="flex items-start justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                {stat.title}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-neutral-300">
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
                <p className="mt-1 text-xs text-neutral-500">{stat.subtitle}</p>
              </div>
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-bold text-emerald-500">
                {stat.trend}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}