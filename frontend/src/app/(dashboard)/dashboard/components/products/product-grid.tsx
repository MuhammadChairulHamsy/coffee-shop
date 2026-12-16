"use client";

import Image from "next/image";
import { Pencil, Trash2, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types/product";
import { formatIDR } from "@/utils/format";

type ProductGridProps = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
};

export function ProductGrid({ products, onEdit, onDelete }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <div key={product.id} className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-950 p-4 shadow-sm">
          <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg bg-neutral-900">
            {product.imageUrl ? (
              <Image src={product.imageUrl} alt={product.name} fill className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Coffee className="size-10 text-neutral-600" />
              </div>
            )}
          </div>
          <h3 className="font-semibold text-neutral-50 line-clamp-1">{product.name}</h3>
          <p className="text-sm text-neutral-400 line-clamp-1">{product.category?.name}</p>
          <p className="mt-2 font-bold text-neutral-200">{formatIDR(product.price)}</p>
          
          <div className="mt-4 flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => onEdit(product)}>
              <Pencil className="mr-2 size-3.5" /> Edit
            </Button>
            <Button variant="destructive" className="flex-1" onClick={() => onDelete(product)}>
              <Trash2 className="mr-2 size-3.5" /> Hapus
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}