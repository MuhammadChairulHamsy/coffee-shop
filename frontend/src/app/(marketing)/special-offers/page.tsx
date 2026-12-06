"use client";

import * as React from "react";
import { Timer, Info, ArrowRight, Heart, Truck, CheckCircle2, RefreshCw, Calendar, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Image from "next/image";

/* =========================================================
   DATA DUMMY
   ========================================================= */

const FILTER_TABS = [
  { id: "all", label: "All Offers" },
  { id: "beans", label: "Coffee Beans" },
  { id: "accessories", label: "Accessories" },
  { id: "gear", label: "Brewing Gear" },
  { id: "bundles", label: "Bundle Packs" },
  { id: "instant", label: "Instant & Cold Brew" },
];

const FLASH_BATCHES = [
  {
    id: 1,
    name: "Spice Island Blend",
    type: "BLEND",
    roast: "WASHED",
    notes: "Cinnamon, Vanilla bean, Toasted Pecan",
    price: 12,
    originalPrice: 16,
    discount: "25%",
    imageUrl: "/image/products/spice-island.jpg",
  },
  {
    id: 2,
    name: "Hair Bender Reserve",
    type: "ESPRESSO ROAST",
    roast: "MEDIUM DARK",
    notes: "Dark cherry, Fudge, Meyer lemon",
    price: 12,
    originalPrice: 16,
    discount: "25%",
    imageUrl: "/image/products/hair-bender.jpg",
  },
  {
    id: 3,
    name: "Cold Brew Blend",
    type: "COLD BREW",
    roast: "COARSE GROUND",
    notes: "Cacao nibs, Molasses, Silky body",
    price: 16,
    originalPrice: 20,
    discount: "20%",
    imageUrl: "/image/products/cold-brew.jpg",
  },
  {
    id: 4,
    name: "Honduras El Puente",
    type: "SINGLE ORIGIN",
    roast: "NATURAL GEISHA",
    notes: "Jasmine, Bergamot, White Peach",
    price: 80,
    originalPrice: 100,
    discount: "20%",
    imageUrl: "/image/products/honduras.jpg",
  },
]

export default function SpecialOffersPage() {
  const [activeTab, setActiveTab] = React.useState("all");

  return (
    <section className="mb-24 mt-10 overflow-hidden lg:mt-24">
      <div className="container mx-auto px-4 md:px-5">
        
        {/* ================= 1. HEADER SECTION ================= */}
        <div className="flex flex-col items-center text-center">
          
          {/* Countdown Badge */}
          <div className="mb-6 flex items-center gap-2 rounded-full bg-[#F5ECE9] px-4 py-1.5 text-xs font-medium text-[#6B4C44] sm:text-sm">
            <Timer className="h-4 w-4" />
            <span className="font-bold uppercase tracking-wider">FLASH ROAST DEALS ENDING IN:</span>
            <span className="font-mono font-bold text-foreground">14h 12m 38s</span>
          </div>

          {/* Heading */}
          <h1 className="font-inter text-4xl font-black leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Weekend{" "}
            <span className="font-playfair italic text-[#8B4513]">special</span>{" "}
            offers
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg">
            Check out our daily & weekend special selections with up to{" "}
            <span className="font-bold text-[#8B4513]">25% OFF</span>. 
            Handcrafted micro-batch roasts and precision barista equipment delivered fresh.
          </p>

          {/* Filter Tabs */}
          <div className="mt-10 flex w-full flex-wrap items-center justify-center gap-2 md:gap-3">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold transition-colors sm:text-sm",
                  activeTab === tab.id
                    ? "bg-[#1C130C] text-white shadow-sm"
                    : "bg-[#F4F1EC] text-muted-foreground hover:bg-[#E8E4DD] hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

         {/* ================= 2. PRODUCT GRID ================= */}
        <div className="mt-16">
          {/* Info Bar di atas Grid */}
          <div className="mb-6 flex items-center justify-between text-xs font-medium text-muted-foreground sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C06750]" />
              Showing 4 Curated Flash Batches
            </div>
            <span>Roast Cycle: Saturday Fresh Roast</span>
          </div>

          {/* Grid Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FLASH_BATCHES.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col rounded-3xl border border-border/40 bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-neutral-900/40"
              >
                {/* Image Container */}
                <div className="relative mb-5 aspect-4/3 w-full overflow-hidden rounded-2xl bg-[#F5F0EB]">
                  {/* Diskon Badge */}
                  <div className="absolute right-3 top-3 z-10 rounded-full bg-[#FADCD5] px-2.5 py-1 text-[10px] font-bold text-[#D16A55] shadow-sm">
                    -{product.discount}
                  </div>
                  
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover p-6 transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>

                {/* Info Section */}
                <div className="flex flex-1 flex-col">
                  {/* Type & Roast */}
                  <div className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <span>{product.type}</span>
                    <span className="text-[8px]">●</span>
                    <span>{product.roast}</span>
                  </div>

                  {/* Name */}
                  <h3 className="font-playfair text-lg font-bold text-foreground">
                    {product.name}
                  </h3>

                  {/* Notes */}
                  <p className="mt-1 mb-4 line-clamp-2 text-xs text-muted-foreground">
                    Notes: {product.notes}
                  </p>

                  {/* Harga & Aksi */}
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-black text-foreground">
                        ${product.price}
                      </span>
                      <span className="text-xs text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 rounded-full border-border/60 hover:bg-muted"
                      >
                        <Heart className="h-3.5 w-3.5" />
                      </Button>
                      <Button className="h-8 rounded-full bg-[#1C130C] px-4 text-xs font-semibold text-white hover:bg-[#3d1c11]">
                        Add
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

          {/* ================= 3. EXCLUSIVE COFFEE CLUB (SUBSCRIPTION) ================= */}
        <div className="mt-24 flex flex-col items-center justify-between gap-10 rounded-[2.5rem] bg-[#F4F0EB] p-8 md:flex-row md:gap-12 lg:p-12 dark:bg-neutral-900/40">
          
          {/* Konten Kiri */}
          <div className="flex w-full flex-col items-start lg:w-1/2">
            <span className="mb-3 text-xs font-bold uppercase tracking-widest text-[#A87C6B]">
              Exclusive Coffee Club
            </span>
            <h2 className="font-playfair text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
              Subscribe & Get <span className="text-[#A87C6B]">20% OFF</span> <br />
              Every Single Month
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Never run out of morning fuel. Tailor your favorite roast profile, pouch size, and grinding method. Cancel or pause anytime with 1-click.
            </p>

            {/* Benefit List */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <Truck className="h-4 w-4 text-[#C06750]" />
                Free Express Shipping
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <CheckCircle2 className="h-4 w-4 text-[#C06750]" />
                Roasted Under 48h
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <RefreshCw className="h-4 w-4 text-[#C06750]" />
                Swap Blends Anytime
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                <Calendar className="h-4 w-4 text-[#C06750]" />
                Surprise Micro-Lots
              </div>
            </div>

            <Button className="group mt-8 cursor-pointer rounded-full bg-[#1C130C] px-6 py-6 text-sm font-semibold text-white hover:bg-[#3d1c11]">
              Start Coffee Subscription
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Gambar Kanan */}
          <div className="relative w-full lg:w-1/2">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl">
              <Image
                src="/image/special-offers/subscription-box.jpg"
                alt="Roaster's Choice Reserve Box"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />
              
              {/* Text Overlay */}
              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6">
                <div className="flex flex-col text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                    Members Choice
                  </span>
                  <span className="font-playfair text-xl font-bold">
                    Roaster's Choice Reserve
                  </span>
                </div>
                <div className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-foreground shadow-sm">
                  From $14/mo
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 4. NEWSLETTER CTA ================= */}
        <div className="relative mt-12 flex flex-col items-center justify-between gap-8 overflow-hidden rounded-[2.5rem] bg-[#FBECE6] p-8 sm:p-12 lg:p-16 md:flex-row dark:bg-[#C06750]/10">
          
          {/* Gambar Kiri (Miring) */}
          <div className="relative hidden w-1/4 shrink-0 md:block">
            <div className="relative aspect-square w-full -rotate-6 overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/image/special-offers/latte-art.jpg"
                alt="Latte Art"
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
          </div>

          {/* Teks & Form Tengah */}
          <div className="relative z-10 flex w-full flex-col items-center text-center">
            <h2 className="font-playfair text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
              Join in and get <span className="text-[#C06750]">%25 OFF!</span>
            </h2>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Subscribe to our roaster newsletter and get instant %25 OFF discount code for your first weekend haul.
            </p>
            
            {/* Form */}
            <form className="mt-6 flex w-full max-w-md items-center gap-2 rounded-full border border-border/50 bg-white p-1.5 shadow-sm dark:bg-neutral-800">
              <div className="flex w-full items-center pl-3">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full bg-transparent px-3 text-xs outline-none placeholder:text-muted-foreground sm:text-sm"
                />
              </div>
              <Button
                type="button"
                className="shrink-0 rounded-full bg-[#1C130C] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#3d1c11]"
              >
                Claim Code
              </Button>
            </form>
          </div>

          {/* Gambar Kanan (Biji Kopi) */}
          <div className="relative hidden w-1/4 shrink-0 md:block">
            <div className="relative aspect-4/3 w-full rotate-3 overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/image/special-offers/beans.jpg"
                alt="Coffee Beans"
                fill
                className="object-cover"
                sizes="200px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}