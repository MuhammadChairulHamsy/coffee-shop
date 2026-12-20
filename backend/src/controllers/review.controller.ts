import type { Request, Response, NextFunction } from "express";
import * as reviewService from "../services/review.service.js";
import type {
  ListReviewsQuery,
  ReplyReviewBody,
  UpdateReviewStatusBody,
} from "../schemas/review.schema.js";
import { generateCSV } from "@/utils/csv.js";

export const getReviews = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.validated!.query as ListReviewsQuery;
    const result = await reviewService.getAllReviews(query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const getReviewStats = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await reviewService.getReviewStats();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updateReviewStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const body = req.validated!.body as UpdateReviewStatusBody;
    const data = await reviewService.updateReviewStatus(id, body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    await reviewService.deleteReview(id);
    res.status(200).json({ success: true, message: "Ulasan berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

export const replyReview = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const body = req.validated!.body as ReplyReviewBody;
    const data = await reviewService.replyReview(id, body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const autoModerateReviews = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { threshold } = req.body ?? {};
    const result = await reviewService.autoModerateReviews(
      typeof threshold === "number" ? threshold : 3,
    );
    res.status(200).json({
      success: true,
      message: `${result.hiddenCount} ulasan disembunyikan`,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteManyReviews = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Tidak ada ID review yang dipilih",
      });
    }

    await reviewService.deleteManyReviews(ids);

    return res.status(200).json({
      success: true,
      message: `${ids.length} review berhasil dihapus`,
    });
  } catch (error) {
    next(error);
    return;
  }
};

export const exportReviews = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const reviews = await reviewService.getAllReviewsForExport();

    const formattedReviews = reviews.map((r) => ({
      id: r.id,
      customerName: r.customerName,
      customerEmail: r.customerEmail,
      customerLocation: r.customerLocation ?? "-",
      productName: r.productName,
      productVariant: r.productVariant ?? "-",
      productWeight: r.productWeight ?? "-",
      rating: r.rating,
      comment: r.comment,
      status: r.status === "published" ? "Dipublikasikan" : "Disembunyikan",
      isReplied: r.isReplied ? "Sudah" : "Belum",
      replyMessage: r.replyMessage ?? "-",
      createdAt: new Date(r.createdAt).toLocaleDateString("id-ID"),
    }));

    const csv = generateCSV(formattedReviews, [
      { key: "id", title: "ID Ulasan" },
      { key: "customerName", title: "Nama Pelanggan" },
      { key: "customerEmail", title: "Email Pelanggan" },
      { key: "customerLocation", title: "Lokasi" },
      { key: "productName", title: "Produk Kopi" },
      { key: "productVariant", title: "Varian" },
      { key: "productWeight", title: "Berat" },
      { key: "rating", title: "Rating (1-5)" },
      { key: "comment", title: "Ulasan" },
      { key: "status", title: "Status" },
      { key: "isReplied", title: "Sudah Dibalas" },
      { key: "replyMessage", title: "Balasan Admin" },
      { key: "createdAt", title: "Tanggal" },
    ]);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="Data_Review_Coffesy_${new Date().toISOString().split("T")[0]}.csv"`,
    );

    res.status(200).send("\uFEFF" + csv);
  } catch (error) {
    next(error);
  }
};
