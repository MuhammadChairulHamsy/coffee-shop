"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Coffee,
  Heart,
  Mail,
  Quote,
  Star,
} from "lucide-react";
import { AboutSkeleton } from "@/app/(marketing)/components/skeletons/about-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  ABOUT_STATS,
  FOUNDATION_CARDS,
  STANDARDS_CARDS,
  ROASTING_MASTERS,
} from "@/constants/about-data";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const AboutPage = () => {
  const [loading, setLoading] = useState(true);

  const Marquee = dynamic(() => import("@/components/ui/marquee"), {
    loading: () => <Skeleton className="h-14 w-full rounded-none" />,
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <AboutSkeleton />;

  return (
    <section className="mt-0">
      {/* ================= 2. MARQUEE ================= */}
      <div className="w-full overflow-hidden">
        <Marquee />
      </div>

      <div className="container mt-10 mx-auto px-4 md:px-5 lg:mt-14">
        {/* ================= 1. HERO SECTION ================= */}
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
          {/* Kolom Kiri: Teks & CTA */}
          <div className="flex w-full flex-col justify-start gap-6 lg:w-[55%]">
            {/* Breadcrumb */}
            <Breadcrumb>
              <BreadcrumbList className="w-fit rounded-full bg-card-foreground px-4 py-1.5 dark:bg-neutral-800">
                <BreadcrumbItem>
                  <BreadcrumbLink
                    render={<Link href="/" />}
                    className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
                  >
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-muted-foreground/50 text-[11px]">
                  /
                </BreadcrumbSeparator>
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-[11px] font-semibold text-foreground">
                    About Coffee
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            {/* Label Kecil */}
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#A87C6B]">
              OUR PHILOSOPHY & MISSION
            </div>

            {/* Heading */}
            <h1 className="wrap-break-word font-inter text-4xl font-extrabold text-foreground sm:text-5xl lg:text-[56px] lg:leading-[1.1]">
              Born From A Passion for <br className="hidden lg:block" />
              <span className="italic text-[#A86244]">Pure Roasted</span>{" "}
              Perfection.
            </h1>

            {/* Paragraph */}
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              Straight to your doorstep. We don't roast our beans until we have
              your order. Every batch is calibrated, micro-roasted with
              artisanal precision, and shipped the very same day.
            </p>

            {/* Tombol CTA */}
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Button className="group cursor-pointer rounded-full bg-foreground px-6 py-5 text-sm font-semibold text-white hover:bg-[#3d1c11]">
                Explore our roasts
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                className="cursor-pointer rounded-full border-none bg-card-foreground px-6 py-5 text-sm font-semibold text-foreground hover:bg-[#ebe6df] dark:bg-neutral-800"
              >
                <Coffee className="mr-2 h-4 w-4" />
                Read our story
              </Button>
            </div>

            {/* Grid Statistik (3 Kolom Terpisah) */}
            <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col rounded-[1.5rem] border border-border/50 bg-card-foreground p-5 shadow-sm dark:bg-neutral-900"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </span>
                  <span className="mt-1 font-inter text-2xl font-bold text-foreground">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-[11px] text-muted-foreground">
                    {stat.description || "Committed to quality"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Gambar Utama */}
          <div className="relative mt-12 flex w-full justify-center lg:mt-0 lg:w-[45%]">
            {/* Wadah Gambar */}
            <div className="relative w-full max-w-96">
              <Image
                src="/image/about/profile-about-coffesy.jpg"
                alt="Coffee Roasting Process"
                width={600}
                height={700}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-auto w-full rounded-[2rem] object-cover shadow-2xl"
              />

              {/* Badge SCA Melayang di Kanan Atas */}
              <div className="absolute -right-4 -top-4 z-20 flex flex-col items-center justify-center rounded-full bg-card-foreground p-4 shadow-xl dark:bg-neutral-800 sm:-right-6 sm:-top-6 sm:p-5">
                <Coffee className="mb-1 h-5 w-5 text-primary" />
                <span className="text-[9px] font-bold uppercase text-muted-foreground">
                  SCA 88+
                </span>
              </div>

              {/* Badge Melayang di Bawah (Same-Day Roasted) */}
              <div className="absolute -bottom-6 left-6 right-6 z-20 flex items-center gap-4 rounded-full bg-card-foreground/95 p-4 shadow-xl backdrop-blur-md dark:bg-neutral-800/95 sm:left-10 sm:right-10 sm:p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FADCD5]">
                  <Coffee className="h-5 w-5 text-primary]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-inter text-sm font-bold text-foreground">
                    Same-Day Roasted
                  </span>
                  <span className="text-[10px] text-muted-foreground line-clamp-1">
                    Guaranteed within 12 hours from cooling tray to...
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 3. WHY WE FOUNDED ================= */}
      <div className="container mx-auto px-4 md:px-5">
        <div className="mt-32 grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col gap-6 lg:col-span-6 lg:pr-8">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C06750]">
              <Coffee className="h-4 w-4" /> Why We Founded Coffeo
            </div>
            <h2 className="font-playfair text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
              Commercial warehouses leave roasted beans sitting on shelves for
              months. We built a{" "}
              <span className="italic text-[#C06750]">
                radical alternative.
              </span>
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-foreground/70 md:text-base">
              <p>
                Coffee is a fresh agricultural fruit, not an industrialized
                pantry dry good. Aromas, delicate floral esters, and complex
                citrus notes oxidize within days after conventional packaging.
                In 2021, Coffeo was born in an independent micro-roastery to
                rewrite the supply chain from the ground up.
              </p>
              <p>
                We operate on a strict on-demand roasting protocol. Your bag
                does not exist when you click purchase. Only after your order
                registers does our roastmaster program the curve, inspect the
                batch, degas in nitrogen-sealed eco-pouches, and ship directly
                to your morning mug.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-4 border-t border-border/50 pt-6">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <Image
                  src="/image/about/founder.jpg"
                  alt="Julian & Clara Moreno"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-inter text-sm font-bold text-foreground">
                  Julian & Clara Moreno
                </span>
                <span className="text-xs text-muted-foreground">
                  Founders & Head Q-Graders, Coffeo
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            {FOUNDATION_CARDS.map((card) => (
              <div
                key={card.id}
                className="flex items-start gap-4 rounded-3xl bg-secondary/50 p-5 shadow-md dark:bg-neutral-900/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-card-foreground">
                  <card.icon className="h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-inter text-base font-bold text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= 4. UNCOMPROMISING STANDARDS ================= */}
      <div className="mt-32">
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="mb-3 block text-xs font-bold uppercase tracking-widest text-primary">
            Uncompromising Standards
          </span>
          <h2 className="font-playfair text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
            We care about the quality of our products
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Drinking coffee is one of the most global rituals you do every day.
            Here is how we build long and comfortable relationships with every
            batch.
          </p>
        </div>

        <div className="container mx-auto px-4 md:px-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STANDARDS_CARDS.map((card) => (
            <div
              key={card.id}
              className="flex flex-col items-center rounded-[2rem] bg-secondary/50 p-8 text-center transition-transform hover:-translate-y-1 dark:bg-neutral-900/40"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-sm dark:bg-neutral-800">
                <card.icon className="h-5 w-5 text-card-foreground" />
              </div>
              <h3 className="mb-3 font-inter text-base font-bold text-foreground">
                {card.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Banner: Direct Farm Origins */}
        <div className="container mx-auto px-4 md:px-5">
          <div className="mt-12 flex flex-col items-center justify-between gap-10 overflow-hidden rounded-[2.5rem] bg-[#FBECE6] p-6 sm:p-10 md:flex-row md:gap-12 lg:p-10 dark:bg-[#C06750]/10">
            <div className="flex flex-col items-start lg:w-1/2">
              <h2 className="font-playfair text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
                Check out our direct <br className="hidden sm:block" /> farm
                origins
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                Trace each lot down to elevation, varietal, and producer.
                Transparent pricing breakdown available for every bean.
              </p>
              <Button className="group mt-8 cursor-pointer rounded-full bg-[#1C130C] px-6 py-5 text-sm font-semibold text-white hover:bg-[#3d1c11]">
                View Origin Farm Map{" "}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-2xl sm:h-72 lg:h-80 lg:w-1/2">
              <Image
                src="/image/about/farm-origins.jpg"
                alt="Direct farm origins coffee beans"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= 5. MEET ROASTING MASTERS ================= */}
      <div className="mt-32 container mx-auto px-4 md:px-5">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              The Artisans
            </span>
            <h2 className="font-playfair text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-5xl">
              Meet Our Roasting Masters
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground">
              Decades of combined cupping experience, drum control, and palate
              calibration behind every batch.
            </p>
          </div>
          <a
            href="#"
            className="group flex items-center gap-2 text-xs font-bold text-foreground hover:text-[#C06750]"
          >
            Read roastermaster logs{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ROASTING_MASTERS.map((master) => (
            <div
              key={master.id}
              className="group overflow-hidden rounded-3xl border border-border/40 bg-background shadow-md transition-all hover:shadow-md dark:bg-neutral-900/40"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden">
                <Image
                  src={master.image}
                  alt={master.name}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-foreground shadow-sm backdrop-blur-md">
                  {master.role}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-xl font-bold text-foreground">
                  {master.name}
                </h3>
                <p className="mt-1 text-xs font-bold text-[#C06750]">
                  Specialty: {master.specialty}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {master.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-border/50 pt-4">
                  <span className="text-[10px] font-medium text-muted-foreground">
                    Favorite:{" "}
                    <strong className="text-foreground">
                      {master.favorite}
                    </strong>
                  </span>
                  <Heart className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-[#C06750]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 6. TESTIMONIAL ================= */}
      <div className="mt-32 flex justify-center container mx-auto px-4 md:px-5">
        <div className="relative flex w-full max-w-4xl flex-col items-center gap-6 overflow-hidden rounded-3xl border border-border/40 bg-background shadow-md p-6 md:flex-row md:p-10 dark:bg-neutral-900/40">
          <Quote className="absolute right-8 top-8 h-16 w-16 text-primary/10" />
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-sm md:h-28 md:w-28">
            <Image
              src="/image/about/avatar-testi.jpg"
              alt="Brooklyn Simmons"
              fill
              sizes="(max-width: 768px) 96px, 112px"
              className="object-cover"
            />
          </div>
          <div className="relative z-10 flex flex-col text-center md:text-left">
            <div className="mb-3 flex justify-center gap-1 md:justify-start">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-4 w-4 fill-[#C06750] text-[#C06750]"
                />
              ))}
            </div>
            <blockquote className="text-sm font-medium leading-relaxed text-foreground sm:text-base md:text-lg">
              "Coffee is by far the most transparent coffee company I've
              supported. Seeing the exact roast date stamped 24 hours before it
              hit my doorstep completely transformed my morning espresso
              ritual."
            </blockquote>
            <div className="mt-4 flex flex-col items-center gap-2 text-xs text-muted-foreground md:flex-row md:items-center">
              <span className="font-bold text-foreground">
                Brooklyn Simmons
              </span>
              <span className="hidden md:inline">•</span>
              <span>Subscribed to Spice Island Blend</span>
              <span className="hidden md:inline">•</span>
              <span className="rounded-full bg-[#FADCD5] px-2 py-0.5 text-[10px] font-bold text-[#D16A55]">
                34 Consecutive Months
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 7. NEWSLETTER ================= */}
      <div className="container mx-auto px-4 md:px-5">
        <div className="relative mt-32 flex flex-col items-center justify-between gap-10 overflow-hidden rounded-[2.5rem] bg-[#FBECE6] py-16 md:flex-row md:px-12 lg:px-20 dark:bg-[#C06750]/10">
          <div className="relative hidden h-48 w-48 shrink-0 overflow-hidden rounded-full shadow-md md:block">
            <Image
              src="/image/coffee-cup.webp"
              alt="Latte Art"
              fill
              sizes="192px"
              className="object-cover"
            />
          </div>
          <div className="relative z-10 flex w-full flex-col items-center text-center">
            <h2 className="font-playfair text-3xl font-bold leading-[1.15] text-foreground sm:text-4xl lg:text-[44px]">
              Join the Coffeo Ritual & get <br className="hidden sm:block" />
              <span className="text-[#C06750]">%25 OFF!</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              Subscribe to our insider roast list for harvest drops, cupping
              notes, and an instant 25% discount code for your first on-demand
              bag.
            </p>
            <form className="mt-8 flex w-full max-w-md items-center gap-2 rounded-full bg-white p-1.5 shadow-sm dark:bg-neutral-800">
              <div className="flex w-full items-center pl-4">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full bg-transparent px-3 text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <Button
                type="button"
                className="shrink-0 rounded-full bg-[#1C130C] px-6 py-3.5 text-xs font-bold text-white hover:bg-[#3d1c11]"
              >
                Subscribe
              </Button>
            </form>
          </div>
          <div className="relative hidden h-40 w-40 shrink-0 overflow-hidden rounded-full shadow-md lg:block">
            <Image
              src="/image/seed-coffee.webp"
              alt="Coffee Beans"
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
