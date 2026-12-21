import type { Request, Response, NextFunction } from "express";
import * as uploadService from "../services/upload.service.js";

export const uploadImage = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "File wajib diisi",
      });
      return;
    }

    // Validasi tipe file (opsional, kalau belum di-handle multer)
    const allowedMimeTypes = [
      "image/png",
      "image/jpeg",
      "image/svg+xml",
      "image/webp",
    ];
    if (!allowedMimeTypes.includes(req.file.mimetype)) {
      res.status(400).json({
        success: false,
        message: "Format file harus PNG, JPG, SVG, atau WebP",
      });
      return;
    }

    const result = await uploadService.uploadImageToCloudinary(
      req.file.buffer,
      "coffesy/settings",
    );

    res.status(200).json({
      success: true,
      data: { url: result.url, publicId: result.publicId },
    });
  } catch (error) {
    next(error);
  }
};