import { prisma } from "../lib/prisma.js";

export type DashboardRange = "7d" | "30d" | "90d";

export async function getDashboardOverview(range: DashboardRange = "7d") {
  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;

  const since = new Date();
  since.setDate(since.getDate() - days);
  since.setHours(0, 0, 0, 0);

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [
    todayRevenueAgg,
    todayOrders,
    totalOrdersRange,
    revenueRangeAgg,
    statusGroups,
    recentOrders,
    ordersForChart,
    topProducts,
  ] = await Promise.all([
    // Pendapatan hari ini (hanya paid)
    prisma.order.aggregate({
      where: {
        createdAt: { gte: startOfToday },
        paymentStatus: "paid",
      },
      _sum: { total: true },
    }),

    // Jumlah order hari ini
    prisma.order.count({
      where: { createdAt: { gte: startOfToday } },
    }),

    // Jumlah order dalam periode
    prisma.order.count({
      where: { createdAt: { gte: since } },
    }),

    // Pendapatan dalam periode (paid)
    prisma.order.aggregate({
      where: {
        createdAt: { gte: since },
        paymentStatus: "paid",
      },
      _sum: { total: true },
    }),

    // Breakdown status order
    prisma.order.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),

    // Order terbaru (untuk RecentOrdersTable / LatestOrdersCard)
    prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      take: 7,
      include: {
        items: {
          select: { productName: true, quantity: true },
        },
      },
    }),

    // Data untuk chart revenue/orders per hari
    prisma.order.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true, total: true, paymentStatus: true },
      orderBy: { createdAt: "asc" },
    }),

    // Top products untuk tabel produk
    prisma.products.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: {
        category: { select: { name: true } },
      },
    }),
  ]);

  // Group revenue & orders per hari
  const dayMap = new Map<string, { revenue: number; orders: number }>();
  for (let i = 0; i < days; i++) {
    const d = new Date(since);
    d.setDate(since.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    dayMap.set(key, { revenue: 0, orders: 0 });
  }

  for (const o of ordersForChart) {
    const key = o.createdAt.toISOString().slice(0, 10);
    const entry = dayMap.get(key);
    if (!entry) continue;
    entry.orders += 1;
    if (o.paymentStatus === "paid") {
      entry.revenue += o.total;
    }
  }

  const revenueSeries = Array.from(dayMap.entries()).map(([date, v]) => ({
    date,
    revenue: v.revenue,
    orders: v.orders,
  }));

  const statusBreakdown = Object.fromEntries(
    statusGroups.map((g) => [g.status, g._count._all]),
  );

  return {
    range,
    stats: {
      todayRevenue: todayRevenueAgg._sum.total ?? 0,
      todayOrders,
      rangeRevenue: revenueRangeAgg._sum.total ?? 0,
      rangeOrders: totalOrdersRange,
    },
    statusBreakdown,
    revenueSeries,
    latestOrders: recentOrders.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      customerName: o.customerName,
      total: o.total,
      status: o.status,
      paymentMethod: o.paymentMethod,
      paymentStatus: o.paymentStatus,
      createdAt: o.createdAt,
      itemsSummary: o.items
        .slice(0, 2)
        .map((i) => `${i.quantity}x ${i.productName}`)
        .join(", "),
    })),
    topProducts: topProducts.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      imageUrl: p.imageUrl,
      price: p.price,
      type: p.type,
      category: p.category?.name ?? "Uncategorized",
      isSpecial: p.is_special,
      isLiked: p.is_liked,
    })),
  };
}