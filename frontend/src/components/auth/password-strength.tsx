"use client";

type PasswordStrengthProps = {
  password: string;
};

function getStrength(password: string): { score: number; label: string; color: string } {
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

export function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;

  const { score, label, color } = getStrength(password);

  return (
    <div className="space-y-1">
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${
              i < score ? color : "bg-neutral-800"
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-neutral-500">
        Kekuatan password: <span className="font-medium">{label}</span>
      </p>
    </div>
  );
}