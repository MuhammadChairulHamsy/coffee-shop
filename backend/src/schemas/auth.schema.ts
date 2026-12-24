import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(8, "Password minimal 8 karakter")
  .max(128, "Password maksimal 128 karakter")
  .refine((val) => /[A-Z]/.test(val), {
    message: "Password harus mengandung minimal 1 huruf besar (A-Z)",
  })
  .refine((val) => /[a-z]/.test(val), {
    message: "Password harus mengandung minimal 1 huruf kecil (a-z)",
  })
  .refine((val) => /[0-9]/.test(val), {
    message: "Password harus mengandung minimal 1 angka (0-9)",
  })
  .refine((val) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(val), {
    message: "Password harus mengandung minimal 1 simbol (!@#$%^&* dll)",
  })
  .refine((val) => !/\s/.test(val), {
    message: "Password tidak boleh mengandung spasi",
  });