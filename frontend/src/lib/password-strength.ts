export type PasswordStrengthResult = {
  score: number;
  label: "Lemah" | "Sedang" | "Kuat";
  color: string;
};

export function getPasswordStrength(password: string): PasswordStrengthResult {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(password)) score++;

  if (score <= 2) return { score, label: "Lemah", color: "bg-rose-500" };
  if (score <= 4) return { score, label: "Sedang", color: "bg-amber-500" };
  return { score, label: "Kuat", color: "bg-emerald-500" };
}