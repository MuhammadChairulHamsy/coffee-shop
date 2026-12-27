"use client";

import { getPasswordStrength } from "@/lib/password-strength";

type PasswordStrengthProps = {
  password: string;
};

export function PasswordStrength({ password }: PasswordStrengthProps) {
  if (!password) return null;

  const { score, label, color } = getPasswordStrength(password);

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