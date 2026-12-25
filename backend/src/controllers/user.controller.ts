import type { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service.js";
import type { CreateUserBody, ListUsersQuery, UpdateUserBody } from "../schemas/user.schema.js";
import { generateCSV } from "@/utils/csv.js";

export const getUserStats = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await userService.getUserStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = req.validated!.query as ListUsersQuery;
    const result = await userService.getAllUsers(query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = req.user!.id;
    const data = await userService.getUserMe(userId);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = req.validated!.body as CreateUserBody;
    const user = await userService.createUser(body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.validated!.params as { id: string };
    const body = req.validated!.body as UpdateUserBody;
    const user = await userService.updateUser(id, body);
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.validated!.params as { id: string };
    await userService.deleteUser(id);
    res.status(200).json({ success: true, message: "Pengguna berhasil dihapus" });
  } catch (error) {
    next(error);
  }
};

export const deleteManyUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Tidak ada ID pengguna yang dipilih",
      });
    }

    await userService.deleteManyUsers(ids);

    return res.status(200).json({
      success: true,
      message: `${ids.length} pengguna berhasil dihapus`,
    });
  } catch (error) {
    next(error);
    return;
  }
};

export const exportUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // 1. Ambil semua user (tanpa limit)
    const users = await userService.getAllUsersForExport();

    // 2. Format tanggal agar rapi sebelum di-parse
    const formattedUsers = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.status,
      createdAt: new Date(u.createdAt).toLocaleDateString("id-ID"),
    }));

   // 3. Generate CSV menggunakan helper baru
    const csv = generateCSV(formattedUsers, [
      { key: "id", title: "ID Pengguna" },
      { key: "name", title: "Nama Lengkap" },
      { key: "email", title: "Email" },
      { key: "role", title: "Role" },
      { key: "status", title: "Status" },
      { key: "createdAt", title: "Tanggal Daftar" },
    ]);

    // 4. Set header agar browser otomatis mendownload file
    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="Data_Pengguna_Coffesy_${new Date().toISOString().split("T")[0]}.csv"`
    );

    // 6. Kirim file
    res.status(200).send("\uFEFF" + csv);
  } catch (error) {
    next(error);
  }
};