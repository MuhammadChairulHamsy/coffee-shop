import { Promo, PromoStatus } from "@/schemas/promo.schema";
import React from "react";

export function usePromoUI() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<PromoStatus | "all">(
    "all",
  );

  const [page, setPage] = React.useState(1);

  const [selectedIds, setSelectedIds] = React.useState<number[]>([]);

  const handleSelectOne = React.useCallback((id: number, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((x) => x !== id),
    );
  }, []);

  const handleSelectAll = React.useCallback(
    (promos: Promo[], checked: boolean) => {
      setSelectedIds(checked ? promos.map((u) => u.id) : []);
    },
    [],
  );

  return {
    search,
    setSearch,
    page,
    setPage,

    selectedIds,

    statusFilter,
    setStatusFilter,

    handleSelectOne,
    handleSelectAll,
  };
}
