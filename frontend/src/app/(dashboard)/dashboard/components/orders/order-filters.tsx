import { Search, Calendar, Truck, Box } from "lucide-react";
import { Button } from "@/components/ui/button";

type OrderFiltersProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
};

export function OrderFilters({ searchQuery, onSearchChange }: OrderFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-52 flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
        <input
          type="text"
          placeholder="Cari nama, no. pesanan, email..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-lg border border-border/40 bg-[#1A1A1A] py-2 pl-9 pr-3 text-sm text-white placeholder:text-neutral-500 focus:border-primary focus:outline-none"
        />
      </div>
      <Button variant="outline" className="h-9 gap-2 rounded-lg border-border/40 bg-[#1A1A1A] text-xs text-neutral-300">
        <Calendar className="h-4 w-4" /> 1 Okt 2024 - 31 Okt 2024
      </Button>
      <Button variant="outline" className="h-9 gap-2 rounded-lg border-border/40 bg-[#1A1A1A] text-xs text-neutral-300">
        <Truck className="h-4 w-4" /> Semua Kurir
      </Button>
      <Button variant="outline" className="h-9 gap-2 rounded-lg border-border/40 bg-[#1A1A1A] text-xs text-neutral-300">
        <Box className="h-4 w-4" /> Semua Produk
      </Button>
    </div>
  );
}