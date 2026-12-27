import { UserSession } from "@/types/session";
import { apiClient } from "@/utils/api";

export const sessionService = {
  list: async (): Promise<UserSession[]> => {
    const { data } = await apiClient.get("/sessions");
    return data.data;
  },
  revoke: async (sessionId: string) => {
    await apiClient.delete(`/sessions/${sessionId}`);
  },
  revokeOthers: async () => {
    await apiClient.post("/sessions/revoke-others");
  },
};