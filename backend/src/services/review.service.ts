import { prisma } from "../lib/prisma.js";
import { NotFoundError } from "../lib/errors.js";
import type { Prisma } from "../generated/prisma/index.js";
import type {
  ListReviewsQuery,
  UpdateReviewStatusBody,
} from "../schemas/review.schema.js";

export const getAllReviews = async (params: ListReviewsQuery) => {
  const { page, limit, search, status, rating, sort } = params;
  const skip = (page - 1) * limit;

  const where: Prisma.ReviewWhereInput = {
    ...(search && {
      OR: [
        { customerName: { contains: search, mode: "insensitive" } },
        { customerEmail: { contains: search, mode: "insensitive" } },
        { productName: { contains: search, mode: "insensitive" } },
        { comment: { contains: search, mode: "insensitive" } },
      ],
    }),
    ...(status && { status }),
    ...(rating && { rating }),
  };

  const orderBy: Prisma.ReviewOrderByWithRelationInput = (() => {
    switch (sort) {
      case "oldest":
        return { createdAt: "asc" };
      case "rating-desc":
        return { rating: "desc" };
      case "rating-asc":
        return { rating: "asc" };
      case "newest":
      default:
        return { createdAt: "desc" };
    }
  })();

  const [data, total] = await prisma.$transaction([
    prisma.review.findMany({
      where,
      orderBy,
      skip,
      take: limit,
    }),
    prisma.review.count({ where }),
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

export const getReviewStats = async () => {
  const [aggregate, totalReviews, pendingReplies] = await prisma.$transaction([
    prisma.review.aggregate({ _avg: { rating: true } }),
    prisma.review.count(),
    prisma.review.count({ where: { isReplied: false } }),
  ]);

  return {
    averageRating: aggregate._avg.rating ?? 0,
    totalReviews,
    pendingReplies,
  };
};

export const updateReviewStatus = async (
  id: number,
  body: UpdateReviewStatusBody,
) => {
  const existing = await prisma.review.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Ulasan tidak ditemukan");

  return prisma.review.update({
    where: { id },
    data: { status: body.status },
  });
};

export const deleteReview = async (id: number) => {
  const existing = await prisma.review.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Ulasan tidak ditemukan");
  return prisma.review.delete({ where: { id } });
};

export const deleteManyReviews = async (ids: number[]) => {
  return prisma.review.deleteMany({
    where: {
      id: { in: ids },
    },
  });
};

export const getAllReviewsForExport = async () => {
  return prisma.review.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      customerName: true,
      customerEmail: true,
      productName: true,
      rating: true,
      comment: true,
      status: true,
      isReplied: true,
      createdAt: true,
    },
  });
};
