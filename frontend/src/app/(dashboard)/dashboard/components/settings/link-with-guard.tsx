"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type LinkWithGuardProps = {
  href: string;
  isDirty: boolean;
  children: React.ReactNode;
  className?: string;
};

export function LinkWithGuard({
  href,
  isDirty,
  children,
  className,
}: LinkWithGuardProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isDirty) return; 

    e.preventDefault();
    const confirmed = window.confirm(
      "Ada perubahan yang belum disimpan. Yakin ingin meninggalkan halaman? Perubahan akan hilang.",
    );
    if (confirmed) {
      router.push(href);
    }
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}