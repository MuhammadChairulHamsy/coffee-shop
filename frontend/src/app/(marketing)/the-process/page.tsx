import Image from "next/image";
import { ArrowRight, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  PROCESS_STATS,
  PROCESS_STEPS,
  SPECTRUM_DATA,
} from "@/constants/process-data";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function TheProcessPage() {
  return (
    <section className="mt-10 overflow-hidden lg:mt-16">
      <div className="container mx-auto px-4 md:px-5">
        {/* ✅ Breadcrumb Section (Sesuai Gambar) */}
        <div className="mb-6 flex justify-center">
          <Breadcrumb>
            <BreadcrumbList className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm">
              <BreadcrumbItem>
                <BreadcrumbLink className="text-muted-foreground hover:text-foreground transition-colors">
                  <Link href="/" suppressHydrationWarning>
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator className="text-muted-foreground/50">
                /
              </BreadcrumbSeparator>

              <BreadcrumbItem>
                <BreadcrumbLink className="text-muted-foreground hover:text-foreground transition-colors">
                  <Link href="/the-process" suppressHydrationWarning>
                    The Process
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator className="text-muted-foreground/50">
                /
              </BreadcrumbSeparator>

              {/* Label Kapsul di Ujung Kanan */}
              <BreadcrumbItem>
                <div className="ml-2 flex items-center gap-1.5 rounded-full bg-[#F5F0EB] px-3 py-1 dark:bg-neutral-800">
                  <Leaf className="h-3 w-3 text-primary" />
                  <span className="text-[10px] font-semibold text-primary sm:text-xs">
                    Peak Flavor Retention • Zero Stale Storage
                  </span>
                </div>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* 1. Header Section */}
        <div className="flex flex-col items-center justify-center gap-6 lg:gap-8">
          <h1 className="text-center font-inter text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl xl:text-6xl">
            From <span className="text-primary">High-Altitude</span> Crop to Your{" "}
            <br className="hidden md:block" />
            Morning Cup.
          </h1>
          <p className="text-center text-base text-muted-foreground md:text-lg">
            Discover the meticulous 3-stage artisanal journey behind every bag
            of Coffesy. <br className="hidden md:block" />
            Freshness isn't a promise, it's our scientific method.
          </p>
        </div>

        {/* 2. Stat Cards Section */}
        <div className="mt-16 flex justify-center">
          <div className="flex w-full max-w-4xl flex-wrap items-center justify-center gap-3 rounded-[2rem] bg-[#F5F0EB] p-3 sm:gap-4 sm:p-4 dark:bg-neutral-900/50">
            {PROCESS_STATS.map((stat, index) => (
              <div
                key={index}
                className="flex min-w-36 flex-1 flex-col items-center justify-center rounded-full bg-white px-6 py-3 shadow-sm transition-transform hover:scale-105 dark:bg-neutral-950 sm:py-4"
              >
                <span
                  className={cn(
                    "text-lg font-bold sm:text-xl",
                    stat.highlight ? "text-primary" : "text-foreground",
                  )}
                >
                  {stat.value}
                </span>
                <span className="mt-1 text-center text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. The 3-Stage Journey Section */}
        <div className="mt-24">
          <div className="mb-12 flex flex-col items-center space-y-4 text-center">
            <div className="flex h-6 w-6 items-center justify-center rounded-full border border-primary/20 bg-background">
              <div className="h-2 w-2 rounded-full bg-primary" />
            </div>
            <h2 className="font-inter text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
              The 3-Stage Scientific Journey
            </h2>
            <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
              Three essential milestones engineered to eliminate oxidation,
              develop peak sweetness, and deliver uncompromising fresh flavor.
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:gap-8">
            {PROCESS_STEPS.map((item, index) => {
              // index 0 (Kanan), index 1 (Kiri), index 2 (Kanan)
              const isImageRight = index % 2 === 0;

              return (
                // ✅ overflow-hidden Dihapus dari container ini
                <div
                  key={item.step}
                  className="rounded-3xl bg-[#F5F0EB] p-6 sm:p-10 dark:bg-neutral-900/40"
                >
                  <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* Kolom Teks */}
                    <div
                      className={cn(
                        "flex flex-col gap-5",
                        isImageRight ? "lg:order-1" : "lg:order-2",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2D1A11] text-xs font-bold text-white">
                          {item.step}
                        </div>
                        <span className="text-xs font-bold tracking-widest text-primary uppercase">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="font-inter text-2xl font-bold text-foreground sm:text-3xl">
                        {item.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {item.description}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-foreground shadow-sm sm:text-xs dark:bg-neutral-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Kolom Gambar */}
                    <div
                      className={cn(
                        "relative h-64 w-full overflow-hidden rounded-xl sm:h-72",
                        isImageRight ? "lg:order-2" : "lg:order-1",
                      )}
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        width={800}
                        height={600}
                        unoptimized
                        className="absolute inset-0 h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10" />

                      <div className="absolute bottom-4 left-4 z-20 flex flex-col text-white">
                        <span className="mb-1 text-[9px] font-bold tracking-widest uppercase opacity-80 sm:text-[10px]">
                          {item.overlayLabel}
                        </span>
                        <span className="font-playfair text-lg font-bold sm:text-xl">
                          {item.overlayValue}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Roasting Spectrum Section */}
        <div className="mt-32">
          {/* Header Spectrum */}
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Sensory Science
              </span>
              <h2 className="font-inter text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
                Our Roasting Spectrum Guide
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Roasting dictates whether you taste the fruit of the coffee
                plant or the caramelization of the seed. Choose the flavor
                horizon that matches your daily brew ritual.
              </p>
            </div>

            {/* Filter Tabs (Static UI) */}
            <div className="flex w-fit items-center rounded-full bg-secondary p-1 dark:bg-neutral-900">
              <button className="rounded-full bg-[#1C130C] px-5 py-2 text-xs font-semibold text-white shadow-sm">
                All Spectra
              </button>
              <button className="rounded-full px-5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground">
                Light
              </button>
              <button className="rounded-full px-5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground">
                Medium
              </button>
              <button className="rounded-full px-5 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground">
                Dark
              </button>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SPECTRUM_DATA.map((roast) => (
              <div
                key={roast.id}
                className="flex flex-col rounded-[2rem] border border-border/40 bg-card-background p-6 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md dark:bg-neutral-900/40"
              >
                {/* Top Bar: Agtron & Dots */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold tracking-widest text-foreground dark:bg-neutral-800">
                    {roast.agtron}
                  </span>
                  <div className="flex gap-1.5">
                    {[1, 2, 3].map((dot) => (
                      <div
                        key={dot}
                        className={cn(
                          "h-2 w-2 rounded-full",
                          dot <= roast.dots
                            ? "bg-[#5C3A21] dark:bg-primary"
                            : "bg-neutral-200 dark:bg-neutral-700",
                        )}
                      />
                    ))}
                  </div>
                </div>

                {/* Image Container */}
                <div className="relative mb-6 flex aspect-4/3 w-full items-center justify-center overflow-hidden rounded-3xl bg-secondary/50">
                  <Image
                    src={roast.imageUrl}
                    alt={roast.roastName}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                {/* Text Content */}
                <div className="flex flex-1 flex-col">
                  <h3 className="font-playfair text-2xl font-bold text-foreground">
                    {roast.roastName}
                  </h3>
                  <span className="mb-4 mt-1 text-xs font-medium text-primary">
                    {roast.tags}
                  </span>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {roast.description}
                  </p>
                </div>

                {/* Details Table */}
                <div className="mt-auto space-y-2.5 border-t border-border/50 pt-5 text-xs">
                  {roast.details.map((detail, idx) => (
                    <div key={idx} className="flex justify-between gap-4">
                      <span className="text-muted-foreground">
                        {detail.label}
                      </span>
                      <span className="text-right font-semibold text-foreground">
                        {detail.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. CTA Section (Taste the Freshness) */}
        <div className="mt-24 flex flex-col items-center justify-center mx-10 gap-10 rounded-[2.5rem] bg-[#FBECE6] p-8 sm:p-12 md:flex-row md:gap-16 lg:p-16 dark:bg-neutral-900/40">
          {/* Gambar di Kiri (Bulat) */}
          <div className="relative shrink-0">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white shadow-xl sm:h-72 sm:w-72 dark:border-neutral-800">
              <Image
                src="/image/coffee-cup.webp"
                alt="Freshly roasted coffee cup"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 300px"
              />
            </div>
          </div>

          {/* Teks & Tombol di Kanan */}
          <div className="flex flex-col items-start text-center md:text-left">
            {/* Label Kecil */}
            <div className="mb-4 inline-flex items-center rounded-full bg-[#FADCD5] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-primary">
              Fresh Batches Roasting Daily
            </div>

            {/* Judul */}
            <h2 className="font-inter text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
              Taste the Freshness Difference.
            </h2>

            {/* Deskripsi */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Elevate your daily ritual with ethically roasted micro-lots
              delivered right after drum cooling. Subscribe today and receive
              20% off your first three recurring deliveries.
            </p>

            {/* Tombol */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button className="group cursor-pointer rounded-full bg-[#2B140C] px-6 py-5 text-sm font-semibold text-white hover:bg-[#3d1c11]">
                Explore our products
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                className="cursor-pointer rounded-full border-none bg-white px-6 py-5 text-sm font-semibold text-foreground shadow-sm hover:bg-neutral-50 dark:bg-neutral-800 dark:hover:bg-neutral-700"
              >
                Join Tasting Club
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
