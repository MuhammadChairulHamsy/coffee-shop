// constants/special-offers-dashboard-data.ts
export const PROMO_TABS = [
  { id: "all", label: "Semua Promo", count: 8 },
  { id: "active", label: "Aktif", count: 5 },
  { id: "scheduled", label: "Terjadwal", count: 2 },
  { id: "expired", label: "Berakhir", count: 1 },
];

export const PROMO_STATS = [
  { label: "TOTAL PROMO AKTIF", value: "5 Promo", subtitle: "Sedang berjalan" },
  { label: "TOTAL PENGGUNAAN KUPON", value: "1,248", subtitle: "Bulan ini" },
  { label: "ESTIMASI DISKON", value: "Rp 4.500.000", subtitle: "Potongan harga" },
];

export const MOCK_PROMOS = [
  {
    id: "PRM-001",
    code: "WEEKEND25",
    name: "Weekend Flash Sale",
    type: "Percentage",
    value: "25%",
    minSpend: "Rp 150.000",
    usage: "124 / 500",
    startDate: "12 Nov 2026",
    endDate: "15 Nov 2026",
    status: "Active",
    statusColor: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  },
  {
    id: "PRM-002",
    code: "NEWMEMBER",
    name: "Diskon Member Baru",
    type: "Fixed Amount",
    value: "Rp 20.000",
    minSpend: "Rp 50.000",
    usage: "890 / 1000",
    startDate: "01 Nov 2026",
    endDate: "30 Nov 2026",
    status: "Active",
    statusColor: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  },
  {
    id: "PRM-003",
    code: "ROASTEDCHRISTMAS",
    name: "Christmas Roast Promo",
    type: "Percentage",
    value: "15%",
    minSpend: "Tanpa Minimum",
    usage: "0 / 200",
    startDate: "20 Des 2026",
    endDate: "25 Des 2026",
    status: "Scheduled",
    statusColor: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  },
];