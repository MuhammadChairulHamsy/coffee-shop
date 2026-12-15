"use client";

import * as React from "react";
// ... import lainnya
import { usePromos, usePromoStats } from "@/hooks/use-promo";
import { useDebounce } from "@/hooks/use-debounce";
import { Ticket } from "lucide-react";

export default function SpecialOffersPage() {
  const [activeTab, setActiveTab] = React.useState("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [page, setPage] = React.useState(1);
  const [isFormOpen, setIsFormOpen] = React.useState(false);

  const debouncedSearch = useDebounce(searchQuery, 300);

  // ✅ Panggil hook dengan parameter
  const { promos, meta, isLoading } = usePromos({
    page,
    limit: 10,
    search: debouncedSearch || undefined,
    status: activeTab as any,
  });
  
  const { stats } = usePromoStats();

  // ✅ Reset page saat filter berubah
  React.useEffect(() => {
    setPage(1);
  }, [debouncedSearch, activeTab]);

  return (
    <div className="space-y-6">
      {/* ... Header ... */}

      {/* ✅ Ganti stat card dari PROMO_STATS (dummy) dengan stats dari API */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-border/40 bg-[#1A1A1A] p-5">
          <div className="flex items-start justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
              TOTAL PROMO AKTIF
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-800 text-neutral-300">
              <Ticket className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-white">
              {stats?.activePromos ?? "-"} Promo
            </h3>
            <p className="mt-1 text-xs text-neutral-500">Sedang berjalan</p>
          </div>
        </div>
        {/* ... dua kartu stat lainnya ... */}
      </div>

      {/* ... Tabs (sesuaikan tab.count dari data jika bisa, atau hardcode) ... */}

      {/* ... Toolbar Search (sama) ... */}

      {/* Table: Ganti filteredPromos dengan promos langsung karena sudah difilter di server */}
      <table>
        {/* ... */}
        <tbody>
          {promos.map((promo) => (
            <tr key={promo.id}>
              {/* ... kolom tabel ... */}
              <td>{promo.minSpend}</td>
              <td>{promo.usedCount} / {promo.usageLimit}</td>
              {/* dst */}
            </tr>
          ))}
        </tbody>
      </table>
      
      {/* ... Empty State ... */}
    </div>
  );
}