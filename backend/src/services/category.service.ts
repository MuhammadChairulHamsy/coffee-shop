import { prisma } from "@/lib/prisma.js";
import type { Prisma } from "@/generated/prisma/index.js";
import { NotFoundError, ConflictError  } from "@/lib/errors.js";
import type {
  ListCategoriesQuery,
  CreateCategoryBody,
  UpdateCategoryBody,
} from "@/schemas/category.schema.js";

export const getAllCategories = async (params: ListCategoriesQuery) => {
  const { page, limit, search, sort } = params;
  const skip = (page - 1) * limit;

  /* ---------- 1. Tentukan Urutan (Order By) ---------- */
  let orderBy: Prisma.CategoryOrderByWithRelationInput = { name: "asc" };

  if (sort === "most-products") {
    orderBy = { products: { _count: "desc" } };
  } else if (sort === "least-products") {
    orderBy = { products: { _count: "asc" } };
  } else if (sort === "name-asc") {
    orderBy = { name: "asc" };
  }

  /* ---------- 2. Where Clause ---------- */
  const where: Prisma.CategoryWhereInput = search
    ? {
        OR: [
          { name: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } },
        ],
      }
    : {};

  /* ---------- 3. Query Prisma (Transaction) ---------- */
  const [categories, total] = await prisma.$transaction([
    prisma.category.findMany({
      where,
      include: {
        _count: { select: { products: true } },
        products: { select: { price: true } },
      },
      orderBy: orderBy,
      skip: skip,
      take: limit,
    }),
    prisma.category.count({ where }),
  ]);

  /* ---------- 4. Format Response ---------- */
  const data = categories.map((c) => {
    const totalValue = c.products.reduce((sum, p) => sum + p.price, 0);
    return {
      id: c.id,
      name: c.name,
      description: c.description,
      productCount: c._count.products,
      totalValue: totalValue,
      lastUpdated: c.updatedAt.toISOString(),
      status: c._count.products > 0 ? "active" : "empty",
    };
  });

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

export const getCategoryById = async (id: number) => {
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) throw new NotFoundError("Category tidak ditemukan");
  return category;
};

export const createCategory = async (body: CreateCategoryBody) => {
  // Cek duplikasi nama
  const existing = await prisma.category.findUnique({
    where: { name: body.name },
  });
  if (existing) {
    throw new ConflictError("Kategori dengan nama ini sudah ada");
  }

  return prisma.category.create({
    data: {
      name: body.name,
      description: body.description || null,
    },
  });
};
export const updateCategory = async (id: number, body: UpdateCategoryBody) => {
  await getCategoryById(id);

   if (body.name) {
    const existing = await prisma.category.findFirst({
      where: {
        name: body.name,
        NOT: { id }, 
      },
    });
    if (existing) {
      throw new ConflictError("Kategori dengan nama ini sudah ada");
    }
  }

  return prisma.category.update({
    where: { id },
    data: {
      ...(body.name !== undefined && { name: body.name }),
      ...(body.description !== undefined && {
        description: body.description || null,
      }),
    },
  });
};

export const deleteCategory = async (id: number) => {
  await getCategoryById(id);
  return prisma.category.delete({ where: { id } });
};

export const deleteManyCategories = async (ids: number[]) => {
  return prisma.category.deleteMany({
    where: {
      id: { in: ids },
    },
  });
};

export const getAllCategoriesForExport = async () => {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: { products: true },
      },
      products: {
        select: { price: true },
      },
    },
  });

  return categories.map((c) => {
    const totalValue = c.products.reduce((sum, p) => sum + p.price, 0);
    return {
      id: c.id,
      name: c.name,
      description: c.description || "-",
      productCount: c._count.products,
      totalValue,
      status: c._count.products > 0 ? "Active" : "Empty",
      createdAt: c.createdAt,
    };
  });
};