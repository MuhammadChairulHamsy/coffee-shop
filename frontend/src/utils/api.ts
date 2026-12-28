import axios from "axios";
import { toast } from "sonner";

export const apiClient = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/api`,
  withCredentials: true,
  timeout: 10_000,
});

let toastShown = false;

apiClient.interceptors.response.use(
  (response) => {
    toastShown = false;
    return response;
  },
  (error) => {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const code = error.response?.data?.code;

      // 403 2FA_REQUIRED → redirect ke halaman aktivasi 2FA
      if (status === 403 && code === "2FA_REQUIRED") {
        if (
          typeof window !== "undefined" &&
          !window.location.pathname.startsWith("/activate-2fa") &&
          !window.location.pathname.startsWith("/dashboard/settings")
        ) {
          toast.error("2FA wajib diaktifkan", {
            description: "Anda akan diarahkan ke halaman aktivasi 2FA.",
          });

          const currentPath = window.location.pathname + window.location.search;
          const url = new URL("/activate-2fa", window.location.origin);
          url.searchParams.set("redirect", currentPath);
          window.location.href = url.toString();
        }
        return Promise.reject(error);
      }

      // 403 2FA_LOCKED (manual guard)
      if (status === 403 && code === "2FA_LOCKED") {
        toast.error("2FA terkunci", {
          description: error.response?.data?.message ?? "Coba lagi nanti.",
        });
        return Promise.reject(error);
      }

      // 403 ADMIN_REQUIRED
      if (status === 403 && code === "ADMIN_REQUIRED") {
        toast.error("Akses ditolak", {
          description:
            error.response?.data?.message ??
            "Hanya admin yang dapat mengakses fitur ini.",
        });
        return Promise.reject(error);
      }

      // 429 ACCOUNT_TEMPORARILY_LOCKED (built-in accountLockout Better Auth)
      if (status === 429 && code === "ACCOUNT_TEMPORARILY_LOCKED") {
        toast.error("2FA terkunci sementara", {
          description: error.response?.data?.message ?? "Coba lagi nanti.",
        });
        return Promise.reject(error);
      }

      // 401 → sesi berakhir
      if (
        status === 401 &&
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
