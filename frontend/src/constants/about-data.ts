import {
  Award,
  Coffee,
  FlaskConical,
  Handshake,
  Leaf,
  User,
  Clock,
} from "lucide-react";

export const ABOUT_STATS = [
  {
    value: "+1,000",
    label: "MICRO BATCHES",
    description: "Roasts perfected",
  },
  {
    value: "+340k",
    label: "COMMUNITY",
    description: "Coffee lovers daily",
  },
  {
    value: "100%",
    label: "DIRECT SOURCING",
    description: "Ethical farm trade",
  },
];
export const FOUNDATION_CARDS = [
  {
    id: "trade",
    icon: Handshake,
    title: "Direct Trade Sourcing",
    description:
      "We contract directly with smallholder farm cooperatives across high-altitude regions in Yirgacheffe, Huila, Tarrazú, and Sumatra. We pay an average of 42% above fair-trade baseline minimums.",
  },
  {
    id: "warehouse",
    icon: Clock,
    title: "Zero Warehouse Stagnation",
    description:
      "No storage silos. No bulk pallet staging. We roast within hours of order confirmation, guaranteeing you receive coffee at its peak resting window (days 4 through 21 post-roast).",
  },
  {
    id: "lab",
    icon: FlaskConical,
    title: "Sensory Lab Tested",
    description:
      "Every origin profile is mapped through temperature probes, moisture analysis, and multiple blind cupping tests to unlock origin terroir before entering production.",
  },
];

export const STANDARDS_CARDS = [
  {
    id: "community",
    icon: Coffee,
    title: "Active community",
    description:
      "You can reach out whenever you want! Live grind advice and barista pairing via live chat.",
  },
  {
    id: "design",
    icon: User,
    title: "Best product design",
    description:
      "We worked a lot to make a great experience with vacuum seals, degas valves, and custom tin accents.",
  },
  {
    id: "quality",
    icon: Award,
    title: "Premium quality",
    description:
      "A premium quality coffee is what our customers deserve. Every bean is scored 85+ points on SCA scales.",
  },
  {
    id: "material",
    icon: Leaf,
    title: "The best material",
    description:
      "Our packaging is crafted from 100% commercially compostable Kraft barriers and plant-based biopolymer liners.",
  },
];

export const ROASTING_MASTERS = [
  {
    id: "marcus",
    name: "Marcus Vance",
    role: "Head Roaster",
    specialty: "Nordic Light Roasts",
    description:
      "15 years in the roastery. If a flavor note isn't in the green, you can't roast it any brighter. The lean, clean, and the latter is non-negotiable.",
    image: "/image/about/team-marcus.jpg",
    favorite: "Yirgacheffe Washed",
  },
  {
    id: "elena",
    name: "Elena Rostova",
    role: "Sensory Director",
    specialty: "Anaerobic Fermentation",
    description:
      "Q-Grader and fermentation specialist. Elena monitors daily batch acidity and sensory profiles for every dispatch.",
    image: "/image/about/team-elena.jpg",
    favorite: "Huila Honey Geisha",
  },
  {
    id: "kaito",
    name: "Kaito Tanaka",
    role: "Curve Architect",
    specialty: "Espresso Caramelization",
    description:
      "Technician and green buyer. Kaito guides our caramelization development without sacrificing the distinct origin terroir.",
    image: "/image/about/team-kaito.jpg",
    favorite: "Sumatra Dark Blend",
  },
];
