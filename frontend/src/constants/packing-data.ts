export const ANATOMY_LAYERS = [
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

export const PASSPORT_STATS = [
  { label: "Roast Date", value: "Within 24 Hours" },
  { label: "Elevation", value: "1,950 MASL" },
  { label: "Processing", value: "Anaerobic Nat." },
  { label: "Cup Score", value: "88.5 SCA" },
];

export const FORMAT_OPTIONS = [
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
