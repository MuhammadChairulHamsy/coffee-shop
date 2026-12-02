import Image from "next/image";
import { ArrowDown, Coffee, Leaf, Wind, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/* =========================================================
   DATA CONSTANTS
   ========================================================= */

const ANATOMY_LAYERS = [
  {
    id: "01",
    title: "Unbleached FSC® Kraft Shell",
    label: "Outer Shield",
    description:
      "Tactile, virgin wood fiber from responsibly harvested forests. Printed with water-based non-toxic soy inks that decompose harmlessly in soil without leaving chemical footprints.",
  },
  {
    id: "02",
    title: "Cellulose Oxygen & Light Barrier",
    label: "Interior Core",
    description:
      "A breakthrough plant-derived cellulose film that delivers an Oxygen Transmission Rate (OTR) under 0.1 cc/m2/day. Blocks harmful UV photons and external humidity with metallurgical efficiency.",
  },
  {
    id: "03",
    title: "Swiss Degassing Valve (Cornstarch PLA)",
    label: "Pressure Valve",
    description:
      "Precision micro-diaphragm opens at 1.5 millibar to vent post-roast CO₂ gases while maintaining a hermetic lock against ambient oxygen, preventing bag puffing or flavor staling.",
  },
  {
    id: "04",
    title: "Plant-Based Resealable Zip Lock",
    label: "Daily Access",
    description:
      "Engineered from fermented corn starch resin. Delivers an audible tactile snap with 90+ days of repeated air-tight reseals after peeling the tear notch.",
  },
];

const PASSPORT_STATS = [
  { label: "Roast Date", value: "Within 24 Hours" },
  { label: "Elevation", value: "1,950 MASL" },
  { label: "Processing", value: "Anaerobic Nat." },
  { label: "Cup Score", value: "88.5 SCA" },
];

const FORMAT_OPTIONS = [
  {
    id: "daily",
    category: "Daily Standard",
    title: "250g Fresh Pouch",
    description:
      "Ideal for 1-2 weeks of fresh pour-overs or espresso pulls. Maintains dynamic acidity and nuanced jasmine aromatics.",
    badge: "Popular",
    badgeStyle: "bg-white/90 text-foreground",
    imageUrl: "/image/packing/format-daily.jpg",
    yieldLabel: "Yield",
    yieldValue: "~ 16 Cups",
  },
  {
    id: "bulk",
    category: "Roastery Bulk",
    title: "1kg Eco Refill Bag",
    description:
      "Heavy-duty triple-gusset bio-liner tailored for high-volume home baristas and small specialty work spaces. Less package waste.",
    badge: "Save 15%",
    badgeStyle: "bg-[#FADCD5] text-[#D16A55]",
    imageUrl: "/image/packing/format-bulk.jpg",
    yieldLabel: "Yield",
    yieldValue: "~ 65 Cups",
  },
  {
    id: "drip",
    category: "Travel & Office",
    title: "Drip Bag Box (10x)",
    description:
      "Japanese origami filter paper filled with single-origin grounds, nitrogen flushed to seal zero oxygen. Just tear open and pour.",
    badge: "Nitro Flushed",
    badgeStyle: "bg-white/90 text-foreground",
    imageUrl: "/image/packing/format-drip.jpg",
    yieldLabel: "Convenience",
    yieldValue: "10 Hang Bags",
  },
  {
    id: "pitcher",
    category: "Pitcher Brew",
    title: "Steep Pack Pitchers",
    description:
      "Four mega-sachets made from compostable abaca hemp. Submerge in 1 liter of chilled water for 16 hours for a silky, chocolatey low-acid concentrate.",
    badge: "Cold Brew",
    badgeStyle: "bg-white/90 text-foreground",
    imageUrl: "/image/packing/format-pitcher.jpg",
    yieldLabel: "Total Brew",
    yieldValue: "4 Liters",
  },
];

/* =========================================================
   MAIN COMPONENT
   ========================================================= */

export default function PackingSection() {
  return (
    <section className="mt-10 overflow-hidden lg:mt-24">
      <div className="container mx-auto px-4 md:px-5">
        
        {/* ================= 1. HERO SECTION ================= */}
        <div className="flex flex-col items-center justify-between gap-16 lg:flex-row lg:gap-12">
          {/* Kolom Kiri: Teks & CTA */}
          <div className="flex w-full flex-col items-start gap-6 lg:w-1/2">
            <div className="flex max-w-fit items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary"></span>
              Circular Stewardship
            </div>

            <h1 className="font-inter text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl xl:text-6xl">
              Engineered for <br className="hidden sm:block" /> Freshness.{" "}
              <br className="hidden sm:block" />
              <span className="text-primary">Designed for the Planet.</span>
            </h1>

            <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
              How we preserve delicate volatile aromatics and sweet natural cup
              profiles while completely eliminating petroleum plastics from your
              morning pour-over ritual.
            </p>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button variant="outline" size="lg" className="cursor-pointer">
                <ArrowDown className="mr-2 h-4 w-4" />
                Explore the pack science
              </Button>
              <Button size="lg" className="cursor-pointer">
                <Coffee className="mr-2 h-4 w-4" />
                Available pack formats
              </Button>
            </div>
          </div>

          {/* Kolom Kanan: Gambar Hero */}
          <div className="relative flex w-full justify-center lg:w-1/2">
            {/* Efek Glow */}
            <div className="absolute inset-0 m-auto h-[80%] w-[80%] rounded-full bg-primary/20 blur-[120px]" />

            {/* Bingkai Utama */}
            <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-border/60 bg-card shadow-2xl">
              <div className="relative aspect-video w-full sm:aspect-square">
                <Image
                  src="/image/packing/packing.jpg"
                  alt="Sustainable coffee packaging"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
              </div>

              {/* Badge 1 */}
              <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-neutral-900/80 px-4 py-2 text-[10px] font-bold tracking-wide text-white shadow-lg backdrop-blur-md sm:text-xs">
                <Wind className="h-4 w-4 text-white" />
                CO₂ Release Valve Active
              </div>

              {/* Badge 2 */}
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/90 px-4 py-2.5 shadow-xl backdrop-blur-lg dark:bg-neutral-900/90">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/20 dark:text-orange-400">
                  <Leaf className="h-4 w-4" />
                </div>
                <div className="flex flex-col pr-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                    ASTM D6400
                  </span>
                  <span className="text-sm font-bold text-neutral-900 dark:text-white">
                    Degrades in 180 Days
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 2. ANATOMY SECTION ================= */}
        <div className="mt-24 flex flex-col items-center space-y-3 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#A87C6B]">
            Multi-Barrier Science
          </span>
          <h2 className="font-inter text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
            The Anatomy of Peak Freshness
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
            Roasted coffee releases carbon dioxide while oxygen degrades
            volatile esters and floral terpenes. We architected a 4-tier
            bio-polymer barrier that matches aluminum foil preservation without
            petroleum residue.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: List Layer */}
          <div className="flex flex-col gap-4 lg:col-span-6">
            {ANATOMY_LAYERS.map((layer) => (
              <div
                key={layer.id}
                className="flex items-start gap-4 rounded-3xl bg-secondary/50 p-5 shadow-md dark:bg-neutral-900/40 sm:p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-card-foreground dark:bg-card-foreground/20 dark:text-card-foreground">
                  {layer.id}
                </div>
                <div className="flex flex-col">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h3 className="font-inter text-lg font-bold text-foreground">
                      {layer.title}
                    </h3>
                    <span className="w-fit rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-muted-foreground shadow-sm dark:bg-neutral-800">
                      {layer.label}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {layer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Kolom Kanan: Gambar & Passport */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-[2rem] bg-secondary/50 p-3 dark:bg-neutral-900/40 sm:p-6">
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/image/packing/packing-anatomy.jpg"
                  alt="Layered Cross-Section of Coffee Packaging"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute left-4 top-4 rounded-full bg-[#1A1A1A] px-4 py-1.5 text-xs font-semibold text-white shadow-md">
                  Layered Cross-Section
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm dark:bg-neutral-800 sm:rounded-3xl sm:p-6">
                <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2">
                    <div className="grid grid-cols-2 gap-0.5 opacity-80">
                      <div className="h-1.5 w-1.5 bg-[#C06750]"></div>
                      <div className="h-1.5 w-1.5 bg-[#C06750]"></div>
                      <div className="h-1.5 w-1.5 bg-[#C06750]"></div>
                      <div className="h-1.5 w-1.5 bg-[#C06750]"></div>
                    </div>
                    <h4 className="font-inter text-sm font-bold text-foreground">
                      Sensory Roast Passport Stamp
                    </h4>
                  </div>
                  <span className="text-[10px] font-medium text-[#C06750] sm:text-xs">
                    Printed Live On-Bag
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-y-4 sm:grid-cols-4 sm:gap-x-4">
                  {PASSPORT_STATS.map((stat) => (
                    <div key={stat.label} className="flex flex-col">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {stat.label}
                      </span>
                      <span className="mt-0.5 text-sm font-bold text-foreground">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 3. FORMAT OPTIONS SECTION ================= */}
        <div className="mt-32">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-[#A87C6B]">
                Curated Portions
              </span>
              <h2 className="font-inter text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
                Format Options for Every Routine
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground lg:text-right">
              From compact single-origin testing pouches to zero-waste 1kg family roastery fills, every format carries our 100% compostable certificate.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FORMAT_OPTIONS.map((format) => (
              <div
                key={format.id}
                className="group flex flex-col rounded-[2rem] border border-border/40 bg-card-background p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-neutral-900/40"
              >
                <div className="relative mb-6 aspect-square w-full overflow-hidden rounded-[1.5rem] bg- bg-secondary/50">
                  <div
                    className={`absolute right-3 top-3 z-10 rounded-full px-3 py-1 text-[10px] font-semibold shadow-sm backdrop-blur-sm ${format.badgeStyle}`}
                  >
                    {format.badge}
                  </div>
                  <Image
                    src={format.imageUrl}
                    alt={format.title}
                    fill
                    className="object-cover p-4"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>

                <div className="flex flex-1 flex-col">
                  <span className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#C06750]">
                    {format.category}
                  </span>
                  <h3 className="font-inter text-xl font-bold text-foreground">
                    {format.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {format.description}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-border/50 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-medium text-muted-foreground">
                      {format.yieldLabel}
                    </span>
                    <span className="text-sm font-bold text-foreground">
                      {format.yieldValue}
                    </span>
                  </div>
                  <Button
                    size="icon"
                    className="h-8 w-8 cursor-pointer rounded-full bg-[#1C130C] hover:bg-[#3d1c11]"
                  >
                    <ArrowRight className="h-4 w-4 text-white" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}