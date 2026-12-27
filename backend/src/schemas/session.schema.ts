import { z } from "zod";

export const sessionParamsSchema = z.object({
  sessionId: z.string().min(1, "Session ID wajib diisi"),
});

export type SessionParams = z.infer<typeof sessionParamsSchema>;