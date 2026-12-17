import type { Request, Response, NextFunction } from "express";
import * as promoService from "../services/promo.service.js";
import type {
  CreatePromoBody,
  ListPromosQuery,
  UpdatePromoBody,
} from "../schemas/promo.schema.js";
import { generateCSV } from "@/utils/csv.js";

export const getPromos = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.validated!.query as ListPromosQuery;
    const data = await promoService.getAllPromos(query);
    res.status(200).json({ success: true, ...data });
  } catch (error) {
    next(error);
  }
};

export const getPromoStats = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const stats = await promoService.getPromoStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

export const createPromo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.validated!.body as CreatePromoBody;
    const data = await promoService.createPromo(body);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const updatePromo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const body = req.validated!.body as UpdatePromoBody;
    const data = await promoService.updatePromo(id, body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deletePromo = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    await promoService.deletePromo(id);
    res.status(200).json({ success: true, message: "Promo berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

export const deleteManyPromos = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Tidak ada ID promo yang dipilih",
      });
    }

    await promoService.deleteManyPromos(ids);

    return res.status(200).json({
      success: true,
      message: `${ids.length} promo berhasil dihapus`,
    });
  } catch (error) {
    next(error);
    return;
  }
};

export const exportPromos = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const promos = await promoService.getAllPromosForExport();

    const formattedPromos = promos.map((p) => ({
      id: p.id,
      code: p.code,
      name: p.name,
      type: p.type === "PERCENTAGE" ? "Persentase" : "Nominal",
      value: p.value,
      minSpend: p.minSpend,
      usageLimit: p.usageLimit,
      usedCount: p.usedCount,
      startDate: new Date(p.startDate).toLocaleDateString("id-ID"),
      endDate: new Date(p.endDate).toLocaleDateString("id-ID"),
      isActive: p.isActive ? "Aktif" : "Nonaktif",
    }));

    const csv = generateCSV(formattedPromos, [
      { key: "id", title: "ID Promo" },               // ✅ Diperbaiki
      { key: "code", title: "Kode Promo" },
      { key: "name", title: "Nama Kampanye" },
      { key: "type", title: "Tipe Diskon" },
      { key: "value", title: "Nilai Potongan" },
      { key: "minSpend", title: "Min. Belanja" },
      { key: "usageLimit", title: "Batas Penggunaan" },
      { key: "usedCount", title: "Sudah Terpakai" },
      { key: "startDate", title: "Tanggal Mulai" },    // ✅ Diperbaiki
      { key: "endDate", title: "Tanggal Selesai" },
      { key: "isActive", title: "Status" },
    ]);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="Data_Promo_Coffesy_${new Date().toISOString().split("T")[0]}.csv"`,
    );

    res.status(200).send("\uFEFF" + csv);
  } catch (error) {
    next(error);
  }
};

