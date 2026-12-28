import type { User, Session } from "better-auth";

declare global {
  namespace Express {
    interface Request {
      user?: User & {
        id: string;
        email: string;
        name: string;
        role?: string;
      };
      session?: Session["session"] & {
        id: string;
        updatedAt: Date;
        expiresAt: Date;
      };
      validated?: {
        body?: unknown;
        params?: unknown;
        query?: unknown;
      };
    }
  }
}

export {};
