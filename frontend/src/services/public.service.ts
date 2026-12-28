import axios from "axios";
import { API_URL } from "@/lib/config";
import { PublicStoreInfo } from "@/types/public";

export const publicService = {
  getStoreInfo: async (): Promise<PublicStoreInfo> => {
    const { data } = await axios.get(`${API_URL}/api/public/store`);
    return data.data;
  },
};