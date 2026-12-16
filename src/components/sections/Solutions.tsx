import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowUpRight } from "lucide-react";

const PLACEMENT_SECTORS = [
  {
    number: "01",
    title: "Educational Institutions",
    description:
      "Convenient access to snacks and beverages for students and staff across campuses.",
  },
  {
    number: "02",
    title: "Hospitals and Healthcare Centres",
    description:
      "Accessible vending solutions for patients, visitors, and healthcare professionals.",
  },
  {
    number: "03",
    title: "Corporate Offices",
    description:
      "Modern refreshment solutions for employees and workplace environments.",
  },
  {
    number: "04",
    title: "Shopping Centres",
    description:
      "Convenient automated retail experiences for mall visitors and shoppers.",
  },
  {
    number: "05",
    title: "Transportation Hubs",
    description:
      "Grab-and-go convenience for commuters and travelers in transit corridors.",
  },
  {
    number: "06",
    title: "High-Footfall Commercial Spaces",
    description:
      "Smart retail placement opportunities across busy commercial buildings.",
  },
];

export function Solutions() {
  return (
    <section className="border-b editorial-rule">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal>
          <div className="mb-12 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              04 — Where VOTRIT Operates
            </span>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1 font-mono text-xs tracking-[0.14em] uppercase hover:text-accent-text transition-colors"
            >
              Explore Locations <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <h2 className="lg:col-span-7 text-3xl sm:text-4xl font-semibold tracking-[-0.02em] uppercase">
              Bringing Smart Retail to Everyday Locations.
            </h2>
            <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-muted">
              VOTRIT aims to establish a connected vending machine network
              across India, bringing automated retail to high-footfall spaces.
            </p>
          </div>
        </ScrollReveal>

        <div className="divide-y editorial-rule border-b editorial-rule">
          {PLACEMENT_SECTORS.map((loc, idx) => (
            <ScrollReveal key={loc.number} delay={idx * 0.04}>
              <div className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-1 font-mono text-xs text-muted">
                  {loc.number}
                </div>
                <div className="sm:col-span-5">
                  <h3 className="text-xl font-medium tracking-tight">
                    {loc.title}
                  </h3>
                </div>
                <div className="sm:col-span-6 text-sm leading-relaxed text-muted">
                  {loc.description}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
