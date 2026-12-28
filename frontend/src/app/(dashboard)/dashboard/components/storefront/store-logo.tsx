"use client";

import * as React from "react";
import Image from "next/image";
import { Coffee } from "lucide-react";

type StoreLogoProps = {
  logoUrl?: string | null;
  storeName: string;
  size?: number;
  className?: string;
};

export function StoreLogo({
  logoUrl,
  storeName,
  size = 40,
  className = "",
}: StoreLogoProps) {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [logoUrl]);

  const hasLogo = Boolean(logoUrl && logoUrl.trim() !== "" && !failed);

  if (!hasLogo) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg bg-primary text-primary-foreground ${className}`}
        style={{ width: size, height: size }}
        aria-label={storeName}
      >
        <Coffee style={{ width: size * 0.55, height: size * 0.55 }} />
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-lg ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={logoUrl!}
        alt={`Logo ${storeName}`}
        width={size}
        height={size}
        className="size-full object-contain"
        unoptimized
        onError={() => setFailed(true)}
      />
    </div>
  );
}