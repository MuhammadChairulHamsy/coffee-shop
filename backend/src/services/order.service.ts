import { prisma } from "../lib/prisma.js";
import type { Prisma } from "../generated/prisma/index.js";
import type { CreateOrderBody, ListOrdersQuery } from "../schemas/order.schema.js";

export async function getOrders(params: ListOrdersQuery) {
  const page = params.page ?? 1;
  const limit = Math.min(params.limit ?? 10, 100);
  const skip = (page - 1) * limit;

  let createdAtFilter: { gte?: Date } | undefined;
  if (params.range === "24h") {
    createdAtFilter = { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (params.range === "7d") {
    createdAtFilter = { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (params.range === "30d") {
    createdAtFilter = { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  const where: Prisma.OrderWhereInput = {
    ...(params.status ? { status: params.status } : {}),
    ...(createdAtFilter ? { createdAt: createdAtFilter } : {}),
    ...(params.search
      ? {
          OR: [
            { orderNumber: { contains: params.search, mode: "insensitive" } },
            { customerName: { contains: params.search, mode: "insensitive" } },
            { customerPhone: { contains: params.search, mode: "insensitive" } },
            { city: { contains: params.search, mode: "insensitive" } },
            { courier: { equals: params.courier, mode: "insensitive" }},
          ],
        }
      : {}),
  };

  const [data, total] = await prisma.$transaction([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: { items: true },
    }),
    prisma.order.count({ where }),
  ]);

  return {
    data,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) || 1 },
  };
}

export async function getOrdersForLabels(params: {
  status?: string;
  search?: string;
  range?: string;
  courier?: string;
}) {
  let createdAtFilter: { gte?: Date } | undefined;
  if (params.range === "24h") {
    createdAtFilter = { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (params.range === "7d") {
    createdAtFilter = { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (params.range === "30d") {
    createdAtFilter = { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  const where: Prisma.OrderWhereInput = {
    ...(params.status ? { status: params.status } : {}),
    ...(params.courier
      ? { courier: { equals: params.courier, mode: "insensitive" } }
      : {}),
    ...(createdAtFilter ? { createdAt: createdAtFilter } : {}),
    ...(params.search
      ? {
          OR: [
            { orderNumber: { contains: params.search, mode: "insensitive" } },
            { customerName: { contains: params.search, mode: "insensitive" } },
            { customerPhone: { contains: params.search, mode: "insensitive" } },
            { city: { contains: params.search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  return prisma.order.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });
}

export async function getOrderStats() {
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [todayRevenueAgg, totalOrdersToday, shippingCount, pendingCount] =
    await prisma.$transaction([
      prisma.order.aggregate({
        where: { createdAt: { gte: startOfDay }, paymentStatus: "paid" },
        _sum: { total: true },
      }),
      prisma.order.count({ where: { createdAt: { gte: startOfDay } } }),
      prisma.order.count({ where: { status: "shipping" } }),
      prisma.order.count({ where: { status: "pending" } }),
    ]);

  return {
    todayRevenue: todayRevenueAgg._sum.total ?? 0,
    todayOrders: totalOrdersToday,
    shippingBatches: shippingCount,
    pendingOrders: pendingCount,
  };
}

export async function getOrderById(id: string) {
  return prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });
}

export async function updateOrderStatus(
  id: string,
  status: string,
  paymentStatus?: string,
  trackingNumber?: string,
) {
  return prisma.order.update({
    where: { id },
    data: {
      status,
      ...(paymentStatus && { paymentStatus }),
      ...(trackingNumber !== undefined && { trackingNumber }),
    },
    include: { items: true },
  });
}

export async function createOrderManual(body: CreateOrderBody) {
  const subtotal = body.items.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );
  const total = subtotal + body.shippingCost - body.discount;

  return prisma.order.create({
    data: {
      orderNumber: body.orderNumber,
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      customerEmail: body.customerEmail ?? null,
      address: body.address,
      city: body.city,
      postalCode: body.postalCode ?? null,
      note: body.note ?? null,
      channel: body.channel,
      status: body.status,
      paymentStatus: body.paymentStatus,
      paymentMethod: body.paymentMethod,
      courier: body.courier,
      courierService: body.courierService ?? null,
      trackingNumber: body.trackingNumber ?? null,
      subtotal,
      shippingCost: body.shippingCost,
      discount: body.discount,
      total,
      items: {
        create: body.items.map((item) => ({
          productName: item.productName,
          variant: item.variant ?? null,
          weight: item.weight ?? null,
          grind: item.grind ?? null,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: { items: true },
  });
}

export async function getAllOrderForExport(params?: {
  status?: string;
  search?: string;
  range?: string;
  courier?: string;
}) {
  let createdAtFilter: { gte?: Date } | undefined;
  if (params?.range === "24h") {
    createdAtFilter = { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) };
  } else if (params?.range === "7d") {
    createdAtFilter = { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) };
  } else if (params?.range === "30d") {
    createdAtFilter = { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) };
  }

  const where: Prisma.OrderWhereInput = {
    ...(params?.status ? { status: params.status } : {}),
    ...(params?.courier
      ? { courier: { equals: params.courier, mode: "insensitive" } }
      : {}),
    ...(createdAtFilter ? { createdAt: createdAtFilter } : {}),
    ...(params?.search
      ? {
          OR: [
            { orderNumber: { contains: params.search, mode: "insensitive" } },
            { customerName: { contains: params.search, mode: "insensitive" } },
            { customerPhone: { contains: params.search, mode: "insensitive" } },
            { city: { contains: params.search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  return prisma.order.findMany({
    where,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      orderNumber: true,
      channel: true,
      customerName: true,
      customerPhone: true,
      city: true,
      address: true,
      total: true,
      paymentMethod: true,
      paymentStatus: true,
      courier: true,
      courierService: true,
      trackingNumber: true,
      status: true,
      createdAt: true,
      items: {
        select: {
          productName: true,
          variant: true,
          weight: true,
          grind: true,
          quantity: true,
          price: true,
        },
      },
    },
  });
}