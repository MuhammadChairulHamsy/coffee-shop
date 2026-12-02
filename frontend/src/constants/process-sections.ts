export const PROCESS_STATS = [
  { value: "1,800+", label: "MASL ELEVATION" },
  { value: "86+", label: "SCA CUPPING SCORE" },
  { value: "0%", label: "DEFECT TOLERANCE" },
  { value: "24 Hrs", label: "ROAST TO SHIP", highlight: true },
];
 
export const PROCESS_STEPS = [
  {
    step: "01",
    category: "ORIGIN & SELECTION",
    title: "High-Altitude Sourcing",
    description:
      "Sourced exclusively from single-origin volcanic smallholders above 1,800m. Cold maturation yields dense beans bursting with natural sugars and crisp florals.",
    tags: ["1,800+ MASL", "Direct Fair Trade"],
    imageUrl: "/image/the-process/process-coffee-1.webp",
    overlayLabel: "ORIGIN & SELECTION",
    overlayValue: "Terrazu & Guji Highlands",
  },
  {
    step: "02",
    category: "THERMAL CRAFTSMANSHIP",
    title: "Tailored Roast Profiling",
    description:
      "Small 12kg cast-iron batches tracked in real time. We precisely control convective heat through the Maillard reaction to highlight origin acidity without char or smoke.",
    tags: ["Small-Batch 12kg", "Agtron Monitored"],
    imageUrl: "/image/the-process/process-coffee-2.jpg",
    overlayLabel: "CRAFTSMANSHIP",
    overlayValue: "Adaptive Roast Curves",
  },
  {
    step: "03",
    category: "PEAK DELIVERY",
    title: "Fresh Dispatch Guarantee",
    description:
      "Zero shelf storage. Every bag is roasted to order, nitrogen-flushed to freeze oxidation, and shipped within 24 hours stamped with roast date and cupping notes.",
    tags: ["24h Roast-to-Ship", "Nitrogen Sealed"],
    imageUrl: "/image/the-process/process-coffee-3.jpg",
    overlayLabel: "FRESHNESS STAMPED",
    overlayValue: "Dispatched in 24h",
  },
];

export const SPECTRUM_DATA = [
  {
    id: "light",
    roastName: "Light Roast",
    agtron: "AGTRON 65-75",
    dots: 1,
    tags: "Terroir & Floral Acidity",
    description:
      "Halted right after the first crack to preserve the fragile aromatic chlorogenic acids. Boasts intense jasmine florals, bergamot sweetness, and crisp stone fruit vibrancy.",
    details: [
      { label: "Acidity", value: "Vibrant & High" },
      { label: "Best Brewed With", value: "V60 / Chemex / Aeropress" },
      { label: "Flagship Example", value: "Ethiopia Guji Micro-Lot" },
    ],
    imageUrl: "/image/the-process/spectrum-light.jpg", 
  },
  {
    id: "medium",
    roastName: "Medium Roast",
    agtron: "AGTRON 50-60",
    dots: 2,
    tags: "Caramelization & Truffle Body",
    description:
      "Developed through an extended Maillard period. Balancing juicy fruit sugars with warm milk chocolate, toasted macadamia, and velvety salted-caramel mouthfeel.",
    details: [
      { label: "Acidity", value: "Smooth & Rounded" },
      { label: "Best Brewed With", value: "Drip / Espresso / Kalita" },
      { label: "Flagship Example", value: "Honduras El Puente" },
    ],
    imageUrl: "/image/the-process/spectrum-medium.jpg",
  },
  {
    id: "dark",
    roastName: "Dark Roast",
    agtron: "AGTRON 35-45",
    dots: 3,
    tags: "Smoky Molasses & Heavy Body",
    description:
      "Carefully guided to second crack without ever entering bitter carbon territory. Deep notes of 85% Belgian dark cacao, roasted hazelnut, toasted cedar, and rich crema.",
    details: [
      { label: "Acidity", value: "Mellow & Low" },
      { label: "Best Brewed With", value: "French Press / Moka Pot / Milk" },
      { label: "Flagship Example", value: "Coffeo Heritage Blend" },
    ],
    imageUrl: "/image/the-process/spectrum-dark.jpg",
  },
];
