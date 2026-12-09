"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Star,
  Download,
  Plus,
  MessageSquare,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { DUMMY_REVIEWS } from "@/constants/reviews-data";
import { ReviewRow } from "../components/review/review-row";

/* ---------- KOMPONEN STAT CARD ---------- */
function StatCard({ title, value, sub, icon, isWarning }: any) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-neutral-800 bg-[#0A0A0A] p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          {title}
        </span>
        <div
          className={cn(
            "rounded-full p-2",
            isWarning
              ? "bg-amber-500/10 text-amber-500"
              : "bg-emerald-500/10 text-emerald-500",
          )}
        >
          {icon}
        </div>
      </div>
      <div className="mt-4">
        <h3 className="flex items-center gap-2 text-2xl font-bold text-white">
          {value}
          {title.includes("RATING") && (
            <Star className="size-5 fill-amber-400 text-amber-400" />
          )}
        </h3>
        <p className="mt-1 text-xs font-medium text-neutral-500">{sub}</p>
      </div>
    </div>
  );
}

/* ---------- HALAMAN UTAMA ---------- */
export default function ReviewsPage() {
  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-50">
            Ulasan Pelanggan
          </h1>
          <p className="text-sm text-neutral-400">
            Pantau rating produk, urutan baik atau rasa cupping pelanggan, dan
            moderasi ulasan.
          </p>
        </div>
        <div className="flex flex-row gap-2">
          <Button
            variant="outline"
            className="cursor-pointer border-neutral-800 bg-transparent text-neutral-300 hover:bg-neutral-800"
          >
            <Download className="mr-2 size-4" /> Export Ulasan
          </Button>
          <Button className="cursor-pointer bg-white text-black hover:bg-neutral-200">
            <Plus className="mr-2 size-4" /> Moderasi Ulasan
          </Button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="text"
            placeholder="Cari nama pelanggan, produk kopi, atau isi ulasan..."
            className="h-10 w-full rounded-lg border border-neutral-800 bg-[#0A0A0A] pl-9 pr-4 text-sm text-neutral-200 placeholder:text-neutral-600 focus:border-neutral-600 focus:outline-none focus:ring-1 focus:ring-neutral-600"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Select defaultValue="rating-desc">
            <SelectTrigger className="h-10 w-40 border-neutral-800 bg-[#0A0A0A] text-xs text-neutral-300">
              <SelectValue placeholder="Urutkan" />
            </SelectTrigger>
            <SelectContent className="border-neutral-800 bg-neutral-900">
              <SelectItem value="rating-desc">Rating: Semua Bintang</SelectItem>
              <SelectItem value="rating-asc">Rating: Terendah</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="h-10 w-32 border-neutral-800 bg-[#0A0A0A] text-xs text-neutral-300">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="border-neutral-800 bg-neutral-900">
              <SelectItem value="all">Status: Semua</SelectItem>
              <SelectItem value="published">Dipublikasikan</SelectItem>
              <SelectItem value="hidden">Disembunyikan</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="newest">
            <SelectTrigger className="h-10 w-32 border-neutral-800 bg-[#0A0A0A] text-xs text-neutral-300">
              <SelectValue placeholder="Waktu" />
            </SelectTrigger>
            <SelectContent className="border-neutral-800 bg-neutral-900">
              <SelectItem value="newest">Urutan: Terbaru</SelectItem>
              <SelectItem value="oldest">Urutan: Terlama</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-neutral-800 bg-[#0A0A0A]">
          <Table className="w-full">
            <TableHeader>
              <TableRow className="border-neutral-800 hover:bg-transparent">
                <TableHead className="w-12 px-4 py-4">
                  <input
                    type="checkbox"
                    className="size-3.5 rounded border-neutral-700 bg-neutral-900"
                  />
                </TableHead>
                <TableHead className="w-[22%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Pelanggan
                </TableHead>
                <TableHead className="w-[22%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Produk Kopi
                </TableHead>
                <TableHead className="w-[10%] px-4 py-4 text-center text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Rating
                </TableHead>
                <TableHead className="w-[20%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Ulasan
                </TableHead>
                <TableHead className="w-[12%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Tanggal
                </TableHead>
                <TableHead className="w-[10%] px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Status
                </TableHead>
                <TableHead className="w-[4%] px-4 py-4 text-right text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* ✅ Map data dari constants */}
              {DUMMY_REVIEWS.map((review) => (
                <ReviewRow key={review.id} review={review} />
              ))}
            </TableBody>
          </Table>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between border-t border-neutral-800 p-4">
          <span className="text-xs text-neutral-500">
            Menampilkan 1-6 dari 642 ulasan
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-neutral-500 hover:text-neutral-300"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="default"
              size="icon"
              className="size-8 bg-white text-black hover:bg-neutral-200"
            >
              1
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-neutral-400"
            >
              2
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-neutral-400"
            >
              3
            </Button>
            <span className="px-2 text-neutral-600">...</span>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-neutral-400"
            >
              107
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 text-neutral-500 hover:text-neutral-300"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Stat Cards Bottom */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard
          title="Rata-Rata Rating"
          value="4.87 / 5.0"
          sub="Berdasarkan 642 ulasan terverifikasi"
          icon={<Star className="size-5 fill-amber-500" />}
        />
        <StatCard
          title="Total Ulasan Masuk"
          value="642 Ulasan"
          sub="+38 ulasan minggu ini"
          icon={<MessageSquare className="size-5" />}
        />
        <StatCard
          title="Menunggu Balasan"
          value="5 Ulasan"
          sub="Perlu respons tim rostery"
          icon={<TrendingUp className="size-5" />}
          isWarning={true}
        />
      </div>
    </div>
  );
}
