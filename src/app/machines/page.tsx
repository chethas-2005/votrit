import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTransition } from "@/components/animations/PageTransition";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Machines",
  description:
    "Explore the vending machine infrastructure available through the VOTRIT franchise model.",
};

const MACHINE_CATEGORIES = [
  {
    number: "01",
    title: "SNACKS AND BEVERAGES VENDING MACHINE 300 CAP",
    image: "/images/votrit-machine-single.jpg",
    capacity: "300 Items (Single-Door Series)",
    payments: "UPI Payment / RFID Card (Customized)",
    display: "10.5-inch Interactive Touchscreen",
    refrigeration: "Refrigerated storage for snacks and packaged goods",
    environments: "Colleges, offices, clinics, and waiting lounges",
  },
  {
    number: "02",
    title: "DOUBLE DOOR VENDING MACHINE",
    image: "/images/votrit-machine.jpg",
    capacity: "Up to 600 Items (Double-Door Series)",
    payments: "UPI Payment / RFID Card (Customized)",
    display: "21.5-inch Interactive Touchscreen",
    refrigeration: "Chilled multi-tray beverage storage",
    environments: "Campuses, corporate parks, and shopping centres",
  },
  {
    number: "03",
    title: "WATER BOTTLE/BEVERAGES VENDING MACHINE",
    image: "/images/votrit-machine-type03.jpg",
    capacity: "300 to 600 Items depending on configuration",
    payments: "UPI Payment / RFID Card (Customized)",
    display: "10.5-inch or 21.5-inch Touchscreen Interface",
    refrigeration: "Temperature-controlled refrigerated compartments",
    environments: "Hospitals, commercial buildings, and transit hubs",
  },
  {
    number: "04",
    title: "SNACKS VENDING MACHINE 500 CAP",
    image: "/images/votrit-machine-type04.jpg",
    capacity: "500–550 Item Capacity",
    payments: "UPI Payment or RFID Card (Customized)",
    display: "21.4-inch Interactive Touchscreen",
    refrigeration: "Snacks & Beverages (Refrigerated)",
    environments: "High-footfall commercial and public spaces",
  },
  {
    number: "05",
    title: "SNACKS AND BEVERAGES VENDING MACHINE 450 CAP",
    image: "/images/votrit-machine-type05.jpg",
    capacity: "400–450 Items",
    payments: "UPI Payment / Customized RFID Card",
    display: "10.5-inch Interactive Touchscreen",
    refrigeration: "AUTOMATIC (Spiral and Free Fall), Refrigerated",
    environments: "Offices, campuses, hospitals, and retail hubs",
  },
];

export default function MachinesPage() {
  return (
    <PageTransition>
      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="mb-10 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              01 — Franchise Infrastructure
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              VOTRIT Network Hardware
            </span>
          </div>

          <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.03em] uppercase">
            Technology That Powers the VOTRIT Network.
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            Our vending machines are the foundation of our smart retail network.
            Through our franchise model, VOTRIT coordinates machine procurement
            and setup to help franchise owners enter the vending business.
          </p>

          <div className="mt-8 inline-flex items-start gap-3 rounded-2xl border editorial-rule bg-surface px-5 py-4 text-sm">
            <Info className="h-4 w-4 text-accent-text shrink-0 mt-0.5" />
            <span>
              These machines are provided as part of the VOTRIT franchise setup,
              not offered as standalone products for direct sale.
            </span>
          </div>
        </div>
      </section>

      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 space-y-12">
          {MACHINE_CATEGORIES.map((cat, idx) => (
            <ScrollReveal key={cat.number} delay={idx * 0.06}>
              <div className="grid grid-cols-1 gap-8 rounded-3xl border editorial-rule bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 overflow-hidden rounded-2xl bg-[#0E0E0D] p-5">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    width={900}
                    height={800}
                    className="h-72 w-full object-contain"
                  />
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                      {cat.number} / FRANCHISE INFRASTRUCTURE
                    </span>
                    <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
                      {cat.title}
                    </h2>
                  </div>

                  <div className="divide-y editorial-rule border-t border-b editorial-rule text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3">
                      <span className="font-mono text-xs uppercase text-muted">
                        Product Capacity
                      </span>
                      <span className="font-medium">{cat.capacity}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3">
                      <span className="font-mono text-xs uppercase text-muted">
                        Payment Capabilities
                      </span>
                      <span className="font-medium">{cat.payments}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3">
                      <span className="font-mono text-xs uppercase text-muted">
                        Display &amp; Interface
                      </span>
                      <span className="font-medium">{cat.display}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3">
                      <span className="font-mono text-xs uppercase text-muted">
                        Refrigeration
                      </span>
                      <span className="font-medium">{cat.refrigeration}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-3">
                      <span className="font-mono text-xs uppercase text-muted">
                        Suitable Environments
                      </span>
                      <span className="font-medium">{cat.environments}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Start your vending business with VOTRIT.
            </h2>
            <p className="mt-2 text-sm text-muted">
              These machines are coordinated as part of your VOTRIT franchise
              setup.
            </p>
          </div>
          <Link
            href="/contact?type=franchise"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
          >
            Explore Franchise Ownership <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
