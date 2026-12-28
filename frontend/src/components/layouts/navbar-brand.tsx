"use client";

import Link from "next/link";
import { usePublicStore } from "@/hooks/use-public-store";
import { StoreLogo } from "@/app/(dashboard)/dashboard/components/storefront/store-logo";


export function NavbarBrand() {
  const { store } = usePublicStore();

  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <StoreLogo
        logoUrl={store?.logoUrl}
        storeName={store?.storeName ?? "Coffesy"}
        size={36}
        className="rounded-xl"
      />
      <span className="text-lg lg:text-xl font-playfair tracking-tight font-bold text-foreground">
        {store?.storeName ?? "Coffesy"}.
      </span>
    </Link>
  );
}