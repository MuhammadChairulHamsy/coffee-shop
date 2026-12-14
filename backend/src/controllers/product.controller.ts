import type { Request, Response, NextFunction } from "express";
import * as productService from "../services/product.service.js";
import type {
  CreateProductBody,
  ListProductsQuery,
  ToggleLikeBody,
  UpdateProductBody,
} from "../schemas/product.schema.js";
import { generateCSV } from "@/utils/csv.js";

export const getAllProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const query = req.validated!.query as ListProductsQuery;
    const result = await productService.getAllProducts(query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const product = await productService.getProductById(id);
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.validated!.body as CreateProductBody;
    const product = await productService.createProduct(body);
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const body = req.validated!.body as UpdateProductBody;
    const product = await productService.updateProduct(id, body);
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    await productService.deleteProduct(id);
    res.status(200).json({ success: true, message: "Produk berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

export const deleteManyProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Tidak ada ID produk yang dipilih",
      });
    }

    await productService.deleteManyProducts(ids);

    return res.status(200).json({
      success: true,
      message: `${ids.length} produk berhasil dihapus`,
    });
  } catch (error) {
    next(error);
    return;
  }
};

export const exportProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const products  = await productService.getAllProductsForExport();

    // Format data
     const formattedData = products.map((p) => ({
      ...p,
      price: new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(p.price),
      createdAt: new Date(p.createdAt).toLocaleDateString("id-ID"),
    }));

    // Generate CSV
     const csv = generateCSV(formattedData, [
      { key: "id", title: "ID Produk" },
      { key: "name", title: "Nama Produk" },
      { key: "description", title: "Deskripsi" },
      { key: "category", title: "Kategori" },
      { key: "type", title: "Tipe" },
      { key: "price", title: "Harga" },
      { key: "is_special", title: "Status" },
      { key: "createdAt", title: "Tanggal Dibuat" },
    ]);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="Data_Produk_Coffesy_${new Date().toISOString().split("T")[0]}.csv"`
    );

    res.status(200).send("\uFEFF" + csv);
  } catch (error) {
    next(error);
  }
};

export const getSpecialProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await productService.getSpecialProducts();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getLatestProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const data = await productService.getLatestProducts();
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};


export const toggleLike = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.validated!.params as { id: number };
    const { is_liked } = (req.validated!.body ?? {}) as ToggleLikeBody;

    const updated =
      typeof is_liked === "boolean"
        ? await productService.setProductLike(id, is_liked)
        : await productService.toggleProductLike(id);

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};
