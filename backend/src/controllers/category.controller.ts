import type { Request, Response, NextFunction } from "express";
import * as categoryService from "../services/category.service.js";
import type {
  ListCategoriesQuery,
  CreateCategoryBody,
  UpdateCategoryBody,
} from "../schemas/category.schema.js";
import { generateCSV } from "@/utils/csv.js";

export const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.validated!.query as ListCategoriesQuery;
    const category = await categoryService.getAllCategories(query);
    res.status(200).json({ success: true, ...category });
  } catch (error) {
    next(error);
  }
};

export const getCategoryById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const category = await categoryService.getCategoryById(id);
    res.status(200).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.validated!.body as CreateCategoryBody;
    const category = await categoryService.createCategory(body);
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const body = req.validated!.body as UpdateCategoryBody;
    const category = await categoryService.updateCategory(id, body);
    res.status(200).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    await categoryService.deleteCategory(id);
    res
      .status(200)
      .json({ success: true, message: "Category berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

export const deleteManyCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Tidak ada ID category yang dipilih",
      });
    }

    await categoryService.deleteManyCategories(ids);

    return res.status(200).json({
      success: true,
      message: `${ids.length} category berhasil dihapus`,
    });
  } catch (error) {
    next(error);
    return;
  }
};

export const exportCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const categories = await categoryService.getAllCategoriesForExport();

    // Format data
    const formattedData = categories.map((c) => ({
      ...c,
      totalValue: new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(c.totalValue),
      createdAt: new Date(c.createdAt).toLocaleDateString("id-ID"),
    }));

    // Generate CSV
    const csv = generateCSV(formattedData, [
      { key: "id", title: "ID Kategori" },
      { key: "name", title: "Nama Kategori" },
      { key: "description", title: "Deskripsi" },
      { key: "productCount", title: "Jumlah Produk" },
      { key: "totalValue", title: "Total Nilai Produk" },
      { key: "status", title: "Status" },
      { key: "createdAt", title: "Tanggal Dibuat" },
    ]);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="Data_Kategori_Coffesy_${new Date().toISOString().split("T")[0]}.csv"`,
    );

    res.status(200).send("\uFEFF" + csv);
  } catch (error) {
    next(error);
  }
};
