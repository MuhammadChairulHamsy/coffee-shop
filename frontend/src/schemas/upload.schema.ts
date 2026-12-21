import { z } from "zod";

export const uploadResponseSchema = z.object({
  success: z.boolean(),
  data: z.object({
    url: z.string().url(),
    publicId: z.string(),
  }),
});

export type UploadResponse = z.infer<typeof uploadResponseSchema>;