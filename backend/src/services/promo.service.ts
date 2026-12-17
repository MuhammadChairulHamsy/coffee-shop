import { prisma } from "../lib/prisma.js";
import { NotFoundError } from "../lib/errors.js";
import type {
  ListPromosQuery,
  CreatePromoBody,
  UpdatePromoBody,
} from "../schemas/promo.schema.js";

export const getAllPromos = async (params: ListPromosQuery) => {
  const { page, limit, search, status, type } = params;
  const skip = (page - 1) * limit;

  const where = {
    ...(search && {
      OR: [
        { code: { contains: search, mode: "insensitive" as const } },
        { name: { contains: search, mode: "insensitive" as const } },
      ],
    }),
    ...(status !== "all" && {
      isActive: status === "active",
    }),
    ...(type && type !== "all" && { type }),
  };

  const [data, total] = await prisma.$transaction([
    prisma.promo.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.promo.count({ where }),
  ]);

  return {
    data,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getPromoStats = async () => {
  const [activePromos, totalUsage, totalDiscount] = await prisma.$transaction([
    prisma.promo.count({ where: { isActive: true } }),
    prisma.promo.aggregate({ _sum: { usedCount: true } }),
    // Perhitungan diskon bisa lebih kompleks, ini estimasi sederhana
    prisma.promo.aggregate({ _sum: { value: true } }),
  ]);
  return {
    activePromos,
    totalUsage: totalUsage._sum.usedCount || 0,
    totalDiscount: totalDiscount._sum.value || 0,
  };
};

export const createPromo = async (body: CreatePromoBody) => {
  return prisma.promo.create({
    data: {
      ...body,
      startDate: new Date(body.startDate),
      endDate: new Date(body.endDate),
    },
  });
};

export const updatePromo = async (id: number, body: UpdatePromoBody) => {
  const existing = await prisma.promo.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Promo tidak ditemukan");

  return prisma.promo.update({
    where: { id },
    data: {
      ...(body.code && { code: body.code }),
      ...(body.name && { name: body.name }),
      ...(body.type !== undefined && { type: body.type }),
      ...(body.value !== undefined && { value: body.value }),
      ...(body.minSpend !== undefined && { minSpend: body.minSpend }),
      ...(body.usageLimit !== undefined && { usageLimit: body.usageLimit }),
      ...(body.startDate !== undefined && {
        startDate: new Date(body.startDate),
      }),
      ...(body.endDate !== undefined && { endDate: new Date(body.endDate) }),
      ...(body.isActive !== undefined && { isActive: body.isActive }),
    },
  });
};

export const deletePromo = async (id: number) => {
  const existing = await prisma.promo.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Promo tidak ditemukan");
  return prisma.promo.delete({ where: { id } });
};

export const deleteManyPromos = async (ids: number[]) => {
  return prisma.promo.deleteMany({
    where: {
      id: { in: ids },
    },
  });
};

export const getAllPromosForExport = async () => {
  return prisma.promo.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      code: true,
      name: true,
      type: true,     
      value: true,
      minSpend: true,
      usageLimit: true,
      usedCount: true,  
      startDate: true,
      endDate: true,
      isActive: true,
    },
  });
};
