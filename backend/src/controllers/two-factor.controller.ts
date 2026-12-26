import type { Request, Response, NextFunction } from "express";
import * as twoFactorService from "../services/two-factor.service.js";
import type { RegenerateBackupCodesBody } from "@/schemas/two-factor.schema.js";

export const regenerateBackupCodes = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { password } = req.validated!.body as RegenerateBackupCodesBody;

    const result = await twoFactorService.regenerateBackupCodes(
      req.headers,
      password,
    );

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};