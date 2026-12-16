"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  ArrowRight,
  Boxes,
  Snowflake,
  CreditCard,
  Monitor,
  Grid2x2,
  RotateCw,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from "lucide-react";

const KEY_CAPABILITIES = [
  {
    number: "01",
    highlight: "300",
    title: "ITEM CAPACITY",
    description: "Ample storage for snacks and beverages.",
    icon: Boxes,
  },
  {
    number: "02",
    highlight: "REFRIGERATED",
    title: "STORAGE",
    description: "Designed for refrigerated vending.",
    icon: Snowflake,
  },
  {
    number: "03",
    highlight: "UPI & RFID",
    title: "PAYMENTS",
    description: "Convenient digital payment options.",
    icon: CreditCard,
  },
  {
    number: "04",
    highlight: '10.5"',
    title: "TOUCHSCREEN",
    description: "Interactive product selection experience.",
    icon: Monitor,
  },
  {
    number: "05",
    highlight: "CUSTOMIZABLE",
    title: "TRAYS",
    description: "Six trays with customizable spring sizes.",
    icon: Grid2x2,
  },
  {
    number: "06",
    highlight: "SPIRAL &",
    title: "FREE-FALL",
    description: "Automatic product dispensing technology.",
    icon: RotateCw,
  },
];

const DOUBLE_DOOR_SPECS = [
  { label: "Machine Type", value: "Automatic Double-Door Vending Machine" },
  { label: "Price", value: "₹3,60,000 + 18% Tax" },
  {
    label: "Selection",
    value: "Multiple selections based on storage capacity",
  },
  {
    label: "Payment Mode",
    value: "UPI Payment / RFID Card (Customized)",
    highlight: true,
  },
  { label: "Product Category", value: "Customized options available" },
  { label: "Storage Capacity", value: "600 Items", highlight: true },
  { label: "Power Consumption", value: "Approximately 100–200 units/month" },
  { label: "Voltage", value: "230–240 V" },
  { label: "Touchscreen Size", value: "21.5 Inches", highlight: true },
  { label: "Machine Dimensions", value: "Customized" },
  { label: "Number of Trays", value: "6 Trays and Customized" },
  {
    label: "Material & Finishing",
    value: "MS Material with Black Powder Coating",
  },
  { label: "Machine Weight", value: "Approximately 1,000 KG" },
];

const SINGLE_DOOR_SPECS = [
  {
    label: "Machine Type",
    value: "Automatic (Spiral and Free-Fall), Refrigerated",
  },
  { label: "Price", value: "₹1,70,000 + 18% Tax" },
  {
    label: "Selection",
    value: "Multiple selections based on storage capacity",
  },
  {
    label: "Payment Mode",
    value: "UPI Payment / RFID Card (Customized)",
    highlight: true,
  },
  { label: "Product Category", value: "Snacks & Beverages" },
  { label: "Storage Capacity", value: "300 Items", highlight: true },
  { label: "Power Consumption", value: "Approximately 70–100 units per month" },
  { label: "Voltage", value: "230–240 V" },
  { label: "Touchscreen Size", value: "10.5 Inches", highlight: true },
  { label: "Machine Height", value: "6.75 Feet" },
  { label: "Machine Width", value: "3.0 Feet" },
  { label: "Machine Depth", value: "3.06 Feet" },
  {
    label: "Number of Trays",
    value: "6 Trays with Customized Spring Size",
    highlight: true,
  },
  {
    label: "Material & Finishing",
    value: "MS Material with Black Powder Coating",
  },
  { label: "Machine Weight", value: "Approximately 700–800 KG" },
];

const TYPE_03_CAPABILITIES = [
  {
    number: "01",
    title: "Spiral + Elevator System",
    description: "Reliable and controlled beverage dispensing.",
    icon: RotateCw,
  },
  {
    number: "02",
    title: "Refrigerated Storage",
    description: "Designed for chilled beverage dispensing.",
    icon: Snowflake,
  },
  {
    number: "03",
    title: "Smart UPI Payments",
    description: "Convenient digital payment experience.",
    icon: CreditCard,
  },
  {
    number: "04",
    title: "RFID Integration",
    description: "Customized RFID payment support.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Multiple Product Selections",
    description: "Flexible product arrangement based on storage capacity.",
    icon: Grid2x2,
  },
  {
    number: "06",
    title: "10.5-inch Touchscreen",
    description: "Interactive and user-friendly shopping interface.",
    icon: Monitor,
  },
];

const TYPE_03_SPECS = [
  { label: "Machine Type", value: "Automatic (Spiral + Elevator)" },
  { label: "Price", value: "₹2,40,000 + 18% Tax", highlight: true },
  {
    label: "Selection",
    value: "Multiple selections based on storage capacity",
  },
  {
    label: "Payment Mode",
    value: "UPI / RFID Card (Customized)",
    highlight: true,
  },
  { label: "Temperature", value: "Refrigerated" },
  {
    label: "Product Category",
    value: "Beverages Only (Mineral Water Bottles, Juice Bottles, etc.)",
  },
  {
    label: "Power Consumption",
    value: "Approximately 70–100 Units per Month",
  },
  { label: "Voltage", value: "230–240 V" },
  { label: "Touchscreen Size", value: "10.5 Inch", highlight: true },
  { label: "Machine Dimensions", value: "Customized" },
  { label: "Number of Trays", value: "6 Trays with Customized Spring Size" },
  {
    label: "Material & Finishing",
    value: "MS Material with Black Powder Coating",
  },
  { label: "Machine Weight", value: "Approximately 700–800 KG" },
];

const TYPE_04_CAPABILITIES = [
  {
    number: "01",
    title: "500–550 Item Capacity",
    description: "High-capacity product storage.",
    icon: Boxes,
  },
  {
    number: "02",
    title: "Spiral & Free-Fall System",
    description: "Flexible product dispensing.",
    icon: RotateCw,
  },
  {
    number: "03",
    title: "Refrigerated Storage",
    description: "Suitable for snacks and beverages.",
    icon: Snowflake,
  },
  {
    number: "04",
    title: "Smart UPI Payments",
    description: "Convenient digital payments.",
    icon: CreditCard,
  },
  {
    number: "05",
    title: "RFID Integration",
    description: "Customized RFID card support.",
    icon: ShieldCheck,
  },
  {
    number: "06",
    title: "21.4-inch Touchscreen",
    description: "Interactive shopping experience.",
    icon: Monitor,
  },
];

const TYPE_04_SPECS = [
  {
    label: "Machine Type",
    value: "AUTOMATIC (Spiral and Free Fall) with Storage Space",
  },
  { label: "Price", value: "₹2,40,000 + Tax (18%)", highlight: true },
  {
    label: "No. of Selection",
    value: "Multiple selections based on storage capacity",
  },
  {
    label: "Payment Mode",
    value: "UPI Payment or RFID Card (Customized)",
    highlight: true,
  },
  { label: "Product Category", value: "Snacks & Beverages (Refrigerated)" },
  { label: "Storage Capacity", value: "500–550 Item Capacity", highlight: true },
  {
    label: "Power Consumption",
    value: "100–200 Units approximately per month (24/7 usage)",
  },
  { label: "Voltage", value: "230–240 V" },
  { label: "Touchscreen Size", value: "21.4 Inch", highlight: true },
  { label: "Number of Trays", value: "6 Trays with Customized Spring Size" },
  {
    label: "Machine Material & Finishing",
    value: "MS Material with Black Powder Coating",
  },
  { label: "Machine Weight", value: "Approximately 700–800 KG" },
];

const TYPE_05_SPECS = [
  {
    label: "Machine Type",
    value: "AUTOMATIC (Spiral and Free Fall), Refrigerated",
  },
  { label: "Price", value: "₹2,00,000 + 18% GST", highlight: true },
  {
    label: "No. of Selections",
    value: "Multiple selections based on storage capacity",
  },
  {
    label: "Payment Mode",
    value: "UPI Payment / Customized RFID Card",
    highlight: true,
  },
  { label: "Product Category", value: "Snacks & Beverages" },
  { label: "Storage Capacity", value: "400–450 Items", highlight: true },
  {
    label: "Power Consumption",
    value: "Approximately 70–100 Units per Month",
  },
  { label: "Voltage", value: "230–240 V" },
  { label: "Touchscreen Size", value: "10.5 Inch", highlight: true },
  { label: "Machine Dimensions", value: "Height: 6.75 Feet" },
  { label: "Width", value: "3.0 Feet" },
  { label: "Depth", value: "3.06 Feet" },
  { label: "Number of Trays", value: "6 Trays with Customized Spring Size" },
  {
    label: "Machine Material & Finishing",
    value: "MS Material with Black Powder Coating",
  },
  { label: "Machine Weight", value: "Approximately 700–800 KG" },
];

export function Machines() {
  const [showType03Specs, setShowType03Specs] = useState(false);
  const [showType04Specs, setShowType04Specs] = useState(false);
  const [showType05Specs, setShowType05Specs] = useState(false);
  const showcaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !showcaseRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".machine-photo-reveal").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, showcaseRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={showcaseRef} className="border-b editorial-rule">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 space-y-28">
        {/* 01. Key Capabilities – Top Section */}
        <div>
          <ScrollReveal>
            <div className="mb-10 flex items-center justify-between border-b editorial-rule pb-4">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                03 — Our Machines
              </span>
              <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
                Key Capabilities
              </span>
            </div>

            <div className="max-w-3xl space-y-4">
              <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] uppercase">
                BUILT FOR SMART RETAIL.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                Intelligent vending technology designed for everyday convenience.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-2 gap-px border editorial-rule bg-border lg:grid-cols-6">
            {KEY_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <ScrollReveal key={cap.number} delay={idx * 0.04}>
                  <div className="flex h-full flex-col justify-between bg-background p-5 sm:p-6 transition-colors hover:bg-surface/70">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-muted">
                        {cap.number}
                      </span>
                      <Icon className="h-4 w-4 text-accent-text" />
                    </div>

                    <div className="mt-6 space-y-1.5">
                      <p className="text-base sm:text-lg font-semibold tracking-tight leading-snug">
                        <span className="text-accent-text block">
                          {cap.highlight}
                        </span>
                        <span>{cap.title}</span>
                      </p>
                      <p className="text-xs leading-relaxed text-muted">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* 02. Double-Door Vending Machine + Specs */}
        <div className="space-y-14">
          <div className="machine-photo-reveal group relative overflow-hidden rounded-3xl border editorial-rule bg-[#0E0E0D] p-6 sm:p-10 lg:p-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8FF00]">
                01 / AUTOMATIC DOUBLE-DOOR SERIES
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9890]">
                VOTRIT Hardware
              </span>
            </div>

            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl">
              <Image
                src="/images/votrit-machine.jpg"
                alt="The VOTRIT Smart Vending Machine — Automatic Double-Door Series"
                width={1200}
                height={1080}
                priority
                className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </div>
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 gap-8 border-t editorial-rule pt-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6 space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  01 / AUTOMATIC DOUBLE-DOOR SERIES
                </span>
                <h3 className="text-3xl sm:text-4xl font-semibold leading-[1.08] tracking-[-0.02em] uppercase">
                  THE VOTRIT SMART VENDING MACHINE
                </h3>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base sm:text-lg leading-relaxed text-muted">
                  Designed to transform everyday retail experiences through
                  intelligent vending technology, flexible product storage and
                  convenient digital payments.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b editorial-rule pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  Model 01 Specifications
                </span>
                <h4 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] uppercase">
                  ENGINEERED FOR PERFORMANCE.
                </h4>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Double-Door Series
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-2">
              {DOUBLE_DOOR_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 border-b editorial-rule py-4"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {spec.label}
                  </span>
                  <span
                    className={`text-sm sm:text-base font-medium sm:text-right ${
                      spec.highlight ? "text-accent-text font-semibold" : ""
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 03. Single-Door Vending Machine + Specs */}
        <div className="space-y-14 border-t editorial-rule pt-20">
          <div className="machine-photo-reveal group relative overflow-hidden rounded-3xl border editorial-rule bg-[#0E0E0D] p-6 sm:p-10 lg:p-14">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8FF00]">
                02 / SINGLE-DOOR SERIES
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9A9890]">
                VOTRIT Hardware
              </span>
            </div>

            <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl">
              <Image
                src="/images/votrit-machine-single.jpg"
                alt="VOTRIT Single-Door Smart Vending Machine"
                width={1080}
                height={1080}
                className="h-auto w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </div>
          </div>

          <ScrollReveal>
            <div className="grid grid-cols-1 gap-8 border-t editorial-rule pt-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6 space-y-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  02 / SINGLE-DOOR SERIES
                </span>
                <h3 className="text-3xl sm:text-4xl font-semibold leading-[1.05] tracking-[-0.02em] uppercase">
                  COMPACT DESIGN.
                  <br />
                  SMARTER CONVENIENCE.
                </h3>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base sm:text-lg leading-relaxed text-muted">
                  Meet the VOTRIT Single-Door Smart Vending Machine. Designed
                  for convenient access to snacks and beverages, this
                  refrigerated vending solution combines intelligent dispensing
                  technology with seamless digital payments.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b editorial-rule pb-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  Model 02 Specifications
                </span>
                <h4 className="mt-1.5 text-2xl sm:text-3xl font-semibold tracking-[-0.02em] uppercase">
                  TECHNICAL SPECIFICATIONS.
                </h4>
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Single-Door Series
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-2">
              {SINGLE_DOOR_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 border-b editorial-rule py-4"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {spec.label}
                  </span>
                  <span
                    className={`text-sm sm:text-base font-medium sm:text-right ${
                      spec.highlight ? "text-accent-text font-semibold" : ""
                    }`}
                  >
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 04. Machine Comparison */}
        <div className="space-y-12 border-t editorial-rule pt-20">
          <ScrollReveal>
            <div className="space-y-3">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Model Comparison
              </span>
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em] uppercase">
                FIND THE RIGHT VENDING SOLUTION.
              </h3>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Model 01 Card */}
            <ScrollReveal>
              <div className="flex h-full flex-col justify-between rounded-3xl border editorial-rule bg-surface p-7 sm:p-9 space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b editorial-rule pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                      TYPE 01 — SNACKS &amp; BEVERAGES
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-[#0E0E0D] p-4">
                    <Image
                      src="/images/votrit-machine.jpg"
                      alt="Double Door Vending Machine"
                      width={800}
                      height={720}
                      className="h-64 w-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold tracking-tight uppercase">
                      SNACKS AND BEVERAGES VENDING MACHINE 300 CAP
                    </h4>
                    <p className="text-xs text-muted">Snacks &amp; Beverages</p>
                  </div>

                  <ul className="divide-y editorial-rule text-sm">
                    <li className="py-3">600-item capacity</li>
                    <li className="py-3">21.5-inch touchscreen</li>
                    <li className="py-3">Customized product categories</li>
                    <li className="py-3">UPI / RFID</li>
                    <li className="py-3 font-semibold text-accent-text">
                      ₹3,60,000 + 18% Tax
                    </li>
                  </ul>
                </div>

                <Link
                  href="/contact?type=Machine%20enquiry"
                  className="inline-flex w-fit items-center gap-2 rounded-full border editorial-rule px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
                >
                  Enquire About Model 01 <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Model 02 Card */}
            <ScrollReveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-3xl border editorial-rule bg-surface p-7 sm:p-9 space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b editorial-rule pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                      TYPE 02 — DUAL-DOOR AUTOMATIC VENDING MACHINE
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-[#0E0E0D] p-4">
                    <Image
                      src="/images/votrit-machine-single.jpg"
                      alt="Double Door Vending Machine"
                      width={800}
                      height={800}
                      className="h-64 w-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold tracking-tight uppercase">
                      DOUBLE DOOR VENDING MACHINE
                    </h4>
                    <p className="text-xs text-muted">
                      Dual-Door Automatic Vending Machine
                    </p>
                  </div>

                  <ul className="divide-y editorial-rule text-sm">
                    <li className="py-3">300-item capacity</li>
                    <li className="py-3">10.5-inch touchscreen</li>
                    <li className="py-3">
                      Refrigerated spiral and free-fall dispensing
                    </li>
                    <li className="py-3">Snacks and beverages</li>
                    <li className="py-3">UPI / RFID</li>
                    <li className="py-3 font-semibold text-accent-text">
                      ₹1,70,000 + 18% Tax
                    </li>
                  </ul>
                </div>

                <Link
                  href="/contact?type=Machine%20enquiry"
                  className="inline-flex w-fit items-center gap-2 rounded-full border editorial-rule px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
                >
                  Enquire About Model 02 <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Model 03 Card */}
            <ScrollReveal delay={0.16}>
              <div className="flex h-full flex-col justify-between rounded-3xl border editorial-rule bg-surface p-7 sm:p-9 space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b editorial-rule pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                      TYPE 03 — REFRIGERATED BEVERAGE
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-[#050505] p-4">
                    <Image
                      src="/images/votrit-machine-type03.jpg"
                      alt="Vending Machine Type 03 — Refrigerated Beverage Vending Machine"
                      width={800}
                      height={800}
                      className="h-64 w-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold tracking-tight uppercase">
                      WATER BOTTLE/BEVERAGES VENDING MACHINE
                    </h4>
                    <p className="text-xs text-muted">
                      Refrigerated Beverage Vending Machine
                    </p>
                  </div>

                  <ul className="divide-y editorial-rule text-sm">
                    <li className="py-3">Automatic (Spiral + Elevator)</li>
                    <li className="py-3">10.5-inch touchscreen</li>
                    <li className="py-3">6 trays with customized spring size</li>
                    <li className="py-3">Beverages only (Water, Juice, etc.)</li>
                    <li className="py-3">UPI / RFID Card (Customized)</li>
                    <li className="py-3 font-semibold text-accent-text">
                      ₹2,40,000 + 18% Tax
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowType03Specs((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full border editorial-rule px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
                  >
                    {showType03Specs ? "Hide Specifications" : "View Specifications"}
                    {showType03Specs ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <Link
                    href="/contact?type=Machine%20enquiry"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
                  >
                    Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Model 04 Card */}
            <ScrollReveal delay={0.24}>
              <div className="flex h-full flex-col justify-between rounded-3xl border editorial-rule bg-surface p-7 sm:p-9 space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b editorial-rule pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                      TYPE 04 — HIGH-CAPACITY SNACKS &amp; BEVERAGES
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-[#050505] p-4">
                    <Image
                      src="/images/votrit-machine-type04.jpg"
                      alt="Vending Machine Type 04 — High-Capacity Snacks & Beverages Vending Machine"
                      width={800}
                      height={800}
                      className="h-64 w-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold tracking-tight uppercase">
                      SNACKS VENDING MACHINE 500 CAP
                    </h4>
                    <p className="text-xs text-muted">
                      Refrigerated Snacks &amp; Beverages Vending Machine.
                    </p>
                  </div>

                  <ul className="divide-y editorial-rule text-sm">
                    <li className="py-3">500–550 Item Capacity</li>
                    <li className="py-3">21.4-inch touchscreen</li>
                    <li className="py-3">
                      AUTOMATIC (Spiral and Free Fall) with Storage Space
                    </li>
                    <li className="py-3">Snacks &amp; Beverages (Refrigerated)</li>
                    <li className="py-3">UPI Payment or RFID Card (Customized)</li>
                    <li className="py-3 font-semibold text-accent-text">
                      ₹2,40,000 + Tax (18%)
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowType04Specs((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full border editorial-rule px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
                  >
                    {showType04Specs ? "Hide Specifications" : "View Specifications"}
                    {showType04Specs ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <Link
                    href="/contact?type=Machine%20enquiry"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
                  >
                    Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Model 05 Card */}
            <ScrollReveal delay={0.32}>
              <div className="flex h-full flex-col justify-between rounded-3xl border editorial-rule bg-surface p-7 sm:p-9 space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b editorial-rule pb-4">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                      TYPE 05 — SNACKS &amp; BEVERAGES 450 CAP
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl bg-[#050505] p-4">
                    <Image
                      src="/images/votrit-machine-type05.jpg"
                      alt="Vending Machine Type 05 — Snacks and Beverages Vending Machine 450 Cap"
                      width={800}
                      height={800}
                      className="h-64 w-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-semibold tracking-tight uppercase">
                      SNACKS AND BEVERAGES VENDING MACHINE 450 CAP
                    </h4>
                    <p className="text-xs text-muted">
                      A refrigerated smart vending solution designed for
                      convenient dispensing of snacks and beverages, with a
                      capacity of up to 450 items.
                    </p>
                  </div>

                  <ul className="divide-y editorial-rule text-sm">
                    <li className="py-3">400–450 Items storage capacity</li>
                    <li className="py-3">10.5-inch touchscreen</li>
                    <li className="py-3">
                      AUTOMATIC (Spiral and Free Fall), Refrigerated
                    </li>
                    <li className="py-3">Snacks &amp; Beverages</li>
                    <li className="py-3">UPI Payment / Customized RFID Card</li>
                    <li className="py-3 font-semibold text-accent-text">
                      ₹2,00,000 + 18% GST
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowType05Specs((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-full border editorial-rule px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
                  >
                    {showType05Specs ? "Hide Specifications" : "View Specifications"}
                    {showType05Specs ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <Link
                    href="/contact?type=Machine%20enquiry"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
                  >
                    Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Expandable Type 03 Key Capabilities & Technical Specifications */}
          {showType03Specs && (
            <div className="rounded-3xl border editorial-rule bg-surface p-7 sm:p-10 space-y-10">
              <div className="space-y-2 border-b editorial-rule pb-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  VENDING MACHINE TYPE 03 — FULL DETAILS
                </span>
                <h4 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] uppercase">
                  Key Capabilities &amp; Technical Specifications
                </h4>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TYPE_03_CAPABILITIES.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <div
                      key={cap.number}
                      className="rounded-2xl border editorial-rule bg-background p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-muted">
                          {cap.number}
                        </span>
                        <Icon className="h-4 w-4 text-accent-text" />
                      </div>
                      <h5 className="text-sm font-semibold">{cap.title}</h5>
                      <p className="text-xs leading-relaxed text-muted">
                        {cap.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="divide-y editorial-rule border-t border-b editorial-rule">
                {TYPE_03_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {spec.label}
                    </span>
                    <span
                      className={`text-sm font-medium sm:text-right ${
                        spec.highlight ? "text-accent-text font-semibold" : ""
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Expandable Type 04 Key Capabilities & Technical Specifications */}
          {showType04Specs && (
            <div className="rounded-3xl border editorial-rule bg-surface p-7 sm:p-10 space-y-10">
              <div className="space-y-2 border-b editorial-rule pb-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  SNACKS VENDING MACHINE 500 CAP — FULL DETAILS
                </span>
                <h4 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] uppercase">
                  Key Capabilities &amp; Technical Specifications
                </h4>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {TYPE_04_CAPABILITIES.map((cap) => {
                  const Icon = cap.icon;
                  return (
                    <div
                      key={cap.number}
                      className="rounded-2xl border editorial-rule bg-background p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-muted">
                          {cap.number}
                        </span>
                        <Icon className="h-4 w-4 text-accent-text" />
                      </div>
                      <h5 className="text-sm font-semibold">{cap.title}</h5>
                      <p className="text-xs leading-relaxed text-muted">
                        {cap.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="divide-y editorial-rule border-t border-b editorial-rule">
                {TYPE_04_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {spec.label}
                    </span>
                    <span
                      className={`text-sm font-medium sm:text-right ${
                        spec.highlight ? "text-accent-text font-semibold" : ""
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Expandable Type 05 Technical Specifications */}
          {showType05Specs && (
            <div className="rounded-3xl border editorial-rule bg-surface p-7 sm:p-10 space-y-10">
              <div className="space-y-2 border-b editorial-rule pb-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  SNACKS AND BEVERAGES VENDING MACHINE 450 CAP — FULL DETAILS
                </span>
                <h4 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] uppercase">
                  Technical Specifications
                </h4>
              </div>

              <div className="divide-y editorial-rule border-t border-b editorial-rule">
                {TYPE_05_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {spec.label}
                    </span>
                    <span
                      className={`text-sm font-medium sm:text-right ${
                        spec.highlight ? "text-accent-text font-semibold" : ""
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 05. Enquiry CTA */}
        <ScrollReveal>
          <div className="rounded-3xl border editorial-rule bg-surface p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-3">
                <h3 className="text-2xl sm:text-4xl font-semibold tracking-[-0.02em] uppercase">
                  NEED A SMARTER RETAIL SOLUTION?
                </h3>
                <p className="text-base leading-relaxed text-muted">
                  Find the right vending machine for your space. Let&apos;s
                  build a smarter retail experience together.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap items-center gap-4 lg:justify-end">
                <Link
                  href="/contact?type=Machine%20enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
                >
                  Enquire About This Machine
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border editorial-rule px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
                >
                  Talk to Our Team
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
