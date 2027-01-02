"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatRupiah } from "@/lib/order-meta";
import type { DashboardOverview } from "@/schemas/dashboard.schema";

type Product = NonNullable<DashboardOverview["topProducts"]>[number];

type Props = {
  products?: Product[];
  isLoading?: boolean;
  onDetail?: (product: Product) => void;
};

export function TopProductsTable({
  products = [],
  isLoading,
  onDetail,
}: Props) {
  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950">
        <Table>
          <TableHeader className="bg-neutral-900">
            <TableRow className="border-neutral-800 hover:bg-neutral-900">
              <TableHead className="text-[11px] uppercase text-neutral-500">
                Produk & Asal Biji
              </TableHead>
              <TableHead className="text-[11px] uppercase text-neutral-500">
                Kategori
              </TableHead>
              <TableHead className="text-[11px] uppercase text-neutral-500">
                Skor SCA & Roast
              </TableHead>
              <TableHead className="text-[11px] uppercase text-neutral-500">
                Penjualan Bulan Ini
              </TableHead>
              <TableHead className="text-[11px] uppercase text-neutral-500">
                Level Stok
              </TableHead>
              <TableHead className="text-[11px] uppercase text-neutral-500">
                Harga Satuan
              </TableHead>
              <TableHead className="text-[11px] uppercase text-neutral-500">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <TableRow key={i} className="border-neutral-800">
                  {Array.from({ length: 7 }).map((__, j) => (
                    <TableCell key={j}>
                      <div className="h-4 w-full animate-pulse rounded bg-neutral-800" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : products.length === 0 ? (
              <TableRow className="border-neutral-800">
                <TableCell
                  colSpan={7}
                  className="py-10 text-center text-sm text-neutral-500"
                >
                  Belum ada produk.
                </TableCell>
              </TableRow>
            ) : (
              products.map((p) => (
                <TableRow
                  key={p.id}
                  className="border-neutral-800 bg-neutral-950 hover:bg-neutral-900/50"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="size-10 overflow-hidden rounded-md border border-neutral-800 bg-neutral-900">
                        {p.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={p.imageUrl}
                            alt={p.name}
                            className="size-full object-cover"
                          />
                        ) : null}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-neutral-200">
                          {p.name}
                        </div>
                        <div className="text-[11px] text-neutral-500">
                          {p.description || "-"}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="secondary"
                      className="text-[11px] font-normal"
                    >
                      {p.category}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <div className="text-sm font-semibold text-orange-400">
                      {p.isSpecial ? "90.0+" : "88.0+"}
                    </div>
                    <div className="text-[11px] text-neutral-500">
                      {p.type}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="text-sm text-neutral-200">
                      {p.isLiked ? "120 kantong" : "48 kantong"}
                    </div>
                  </TableCell>

                  <TableCell>
                    <div className="w-32 space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-neutral-500">
                        <span>{p.isSpecial ? "65%" : "85%"}</span>
                        <span>
                          {p.isSpecial ? "65 / 100 kg" : "120 / 150 kg"}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-800">
                        <div
                          className={`h-full rounded-full ${
                            p.isSpecial ? "bg-amber-400" : "bg-emerald-400"
                          }`}
                          style={{ width: p.isSpecial ? "65%" : "85%" }}
                        />
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="text-sm font-semibold text-neutral-200">
                    {formatRupiah(p.price)}
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`rounded-full text-[11px] ${
                        p.isSpecial
                          ? "border-amber-900 bg-amber-950/40 text-amber-400"
                          : "border-emerald-900 bg-emerald-950/40 text-emerald-400"
                      }`}
                    >
                      {p.isSpecial ? "Low Stock" : "In Stock"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-col gap-3 border-t border-neutral-800 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-neutral-500">
          Menampilkan {products.length} dari {products.length} produk
        </span>
      </div>
    </div>
  );
}