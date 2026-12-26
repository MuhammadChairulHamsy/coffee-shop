import { z } from "zod";

 export const regenerateBackupCodesBodySchema = z.object({
  password: z.string().min(1, "Password wajib diisi"),
});

export type RegenerateBackupCodesBody = z.infer<
  typeof regenerateBackupCodesBodySchema
>;