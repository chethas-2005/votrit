import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  Layers,
  PackageCheck,
  MapPin,
  Cpu,
  Compass,
  TrendingUp,
} from "lucide-react";

const BENEFITS = [
  {
    title: "Structured Franchise Model",
    description:
      "A clear, guided pathway to enter the smart vending business without building everything from scratch.",
    icon: Layers,
  },
  {
    title: "Machine Procurement Support",
    description:
      "VOTRIT coordinates vending machine procurement and setup as part of the franchise arrangement.",
    icon: PackageCheck,
  },
  {
    title: "Location-Based Business Opportunities",
    description:
      "Guidance on identifying and placing machines in high-footfall everyday environments.",
    icon: MapPin,
  },
  {
    title: "Technology-Enabled Retail",
    description:
      "Modern touchscreen interfaces and cashless UPI & RFID payment capabilities.",
    icon: Cpu,
  },
  {
    title: "Operational Guidance",
    description:
      "Onboarding, setup coordination, and ongoing operational support from the VOTRIT team.",
    icon: Compass,
  },
  {
    title: "Scalable Business Model",
    description:
      "Start with a single unit or expand across multiple locations within the VOTRIT network.",
    icon: TrendingUp,
  },
];

export function WhyVotrit() {
  return (
    <section className="border-b editorial-rule">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal>
          <div className="mb-12 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              03 — Why VOTRIT?
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              Franchise Ownership
            </span>
          </div>

          <h2 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-[-0.02em] uppercase">
            Making Smart Retail Ownership Accessible.
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-px border editorial-rule bg-border sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.title} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between bg-background p-7 sm:p-8 transition-colors hover:bg-surface/60">
                  <Icon className="h-5 w-5 text-accent-text" />
                  <div className="mt-8 space-y-2">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
