"use client";

import Link from "next/link";
import { usePublicStore } from "@/hooks/use-public-store";
import { StoreLogo } from "./store-logo";

export function StorefrontNavbar() {
  const { store, isLoading } = usePublicStore();

  return (
    <header className="flex items-center justify-between border-b px-6 py-3">
      <Link href="/" className="flex items-center gap-3">
        <StoreLogo
          logoUrl={store?.logoUrl}
          storeName={store?.storeName ?? "Coffesy"}
          size={40}
        />
        <div>
          <div className="font-bold">
            {isLoading ? "Memuat..." : (store?.storeName ?? "Coffesy")}
          </div>
          {store?.tagline && (
            <div className="text-xs text-muted-foreground">
              {store.tagline}
            </div>
          )}
        </div>
      </Link>
    </header>
  );
}