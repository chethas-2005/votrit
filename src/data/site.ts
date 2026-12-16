import { LocationSector, MachineSpec, ProcessStep } from "@/types";

export const SITE_CONFIG = {
  name: "VOTRIT",
  tagline: "Smart Vending & Retail Technology",
  description:
    "VOTRIT brings convenience and intelligent retail experiences closer to people through modern vending solutions.",
  email: "votritbusiness@gmail.com",
  phone: "+91 85901 67718",
  instagram: "https://www.instagram.com/votrit.in/",
  whatsapp: "https://wa.me/918590167718",
  copyright: `© ${new Date().getFullYear()} VOTRIT Technologies. All rights reserved.`,
};

export const MACHINES: MachineSpec[] = [
  {
    id: "votrit-cool-pro",
    code: "VT-01 / REFRIGERATED",
    name: "VOTRIT Cool Pro",
    tagline: "Flagship refrigerated smart vending machine",
    description:
      "Engineered for high-traffic environments with precision dual-zone cooling, an interactive 21.5-inch touchscreen, and instant contactless checkout.",
    temperature: "2°C – 8°C Dual-Zone",
    capacity: "Up to 420 SKUs",
    display: "21.5\" 4K Capacitive Touch",
    payments: ["UPI QR", "RFID Tap", "NFC / Cards"],
    features: [
      "Touchscreen interface",
      "UPI payment",
      "RFID payment",
      "Multiple product selections",
      "Intelligent product dispensing",
      "Real-time cloud inventory",
    ],
  },
  {
    id: "votrit-compact",
    code: "VT-02 / COMPACT",
    name: "VOTRIT Compact",
    tagline: "Space-efficient smart retail unit",
    description:
      "Designed for boutique offices, lounges, and clinic waiting areas where footprint matters without sacrificing intelligent dispensing.",
    temperature: "4°C – 10°C Precision",
    capacity: "Up to 240 SKUs",
    display: "15.6\" HD Capacitive Touch",
    payments: ["UPI QR", "RFID Tap"],
    features: [
      "Touchscreen interface",
      "UPI payment",
      "RFID payment",
      "Multiple product selections",
      "Intelligent product dispensing",
      "Whisper-quiet compressor",
    ],
  },
];

export const LOCATIONS: LocationSector[] = [
  {
    id: "education",
    number: "01",
    title: "Educational institutions",
    subtitle: "Campuses, libraries & student hubs",
    description:
      "24/7 access to fresh beverages, healthy snacks, and study essentials between lectures without cafeteria queues.",
    metrics: "Zero staff overhead · Cashless campus",
  },
  {
    id: "hospitals",
    number: "02",
    title: "Hospitals",
    subtitle: "Clinics, waiting lounges & staff wings",
    description:
      "Round-the-clock nourishment for doctors, nurses, and visiting families with hygienic, contactless dispensing.",
    metrics: "24/7 uptime · Hygienic sealed",
  },
  {
    id: "corporate",
    number: "03",
    title: "Corporate offices",
    subtitle: "Tech parks, co-working & studios",
    description:
      "Elevate workplace hospitality with curated refreshments, RFID employee badge integration, and automated restocking.",
    metrics: "RFID badge ready · Custom curation",
  },
  {
    id: "shopping",
    number: "04",
    title: "Shopping centres",
    subtitle: "Malls, concourses & retail corridors",
    description:
      "Monetize high-footfall dead zones with sleek, architectural vending units that complement modern retail interiors.",
    metrics: "High-footfall ROI · Minimal footprint",
  },
  {
    id: "public",
    number: "05",
    title: "Public spaces",
    subtitle: "Transit stations, airports & hubs",
    description:
      "Reliable, vandal-resistant smart retail for commuters and travelers needing instant grab-and-go convenience.",
    metrics: "Cloud telemetry · Instant UPI",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover products.",
    description:
      "Browse curated beverages, fresh snacks, and everyday essentials through the illuminated glass front and crisp digital catalog.",
  },
  {
    number: "02",
    title: "Select your product.",
    description:
      "Tap one or multiple items on the responsive touchscreen interface—view nutrition, pricing, and live stock in real time.",
  },
  {
    number: "03",
    title: "Make a digital payment.",
    description:
      "Scan the dynamic UPI QR code or tap your RFID card/badge for instant, frictionless checkout in under three seconds.",
  },
  {
    number: "04",
    title: "Collect your purchase.",
    description:
      "Our intelligent elevator dispensing system gently delivers your items to the illuminated pickup bay—zero drops, zero jams.",
  },
];
