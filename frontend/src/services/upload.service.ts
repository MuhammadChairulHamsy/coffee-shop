import { apiClient } from "@/utils/api";
import { uploadResponseSchema } from "@/schemas/upload.schema";

export const uploadService = {
  uploadImage: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await apiClient.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const parsed = uploadResponseSchema.parse(data);
    return parsed.data.url;
  },
};