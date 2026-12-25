import axios from "axios";
import { toast } from "sonner";

export const apiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/api`,
  withCredentials: true,
  timeout: 10_000,
});

let toastShown = false;

// ✅ Response interceptor: handle 401 globally
apiClient.interceptors.response.use(
  (response) => {
    toastShown = false; // reset saat response sukses
    return response;
  },
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      if (
        !toastShown &&
        typeof window !== "undefined" &&
        !window.location.pathname.startsWith("/login")
      ) {
        toastShown = true;
        const currentPath = window.location.pathname + window.location.search;

        toast.error("Sesi Anda telah berakhir", {
          id: "session-expired",
          description: "Silakan login kembali untuk melanjutkan.",
          duration: 6000,
          action: {
            label: "Login",
            onClick: () => {
              const loginUrl = new URL("/login", window.location.origin);
              loginUrl.searchParams.set("redirect", currentPath);
              window.location.href = loginUrl.toString();
            },
          },
        });
      }
    }
    return Promise.reject(error);
  },
);
