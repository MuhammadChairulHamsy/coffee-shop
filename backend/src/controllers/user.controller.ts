import type { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service.js";
import type { CreateUserBody, ListUsersQuery, UpdateUserBody } from "../schemas/user.schema.js";

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const query = req.validated!.query as ListUsersQuery;
    const result = await userService.getAllUsers(query);
    res.status(200).json({ success: true, ...result });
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

export const getUserStats = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const stats = await userService.getUserStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};