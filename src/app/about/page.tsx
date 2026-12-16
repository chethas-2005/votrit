import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/animations/PageTransition";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "VOTRIT is a smart retail company building a connected vending machine network across India through a structured franchise model.",
};

const CORE_VALUES = [
  "Innovation",
  "Accessibility",
  "Transparency",
  "Operational Excellence",
  "Scalable Growth",
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="mb-10 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              01 — About VOTRIT
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              Smart Retail Franchise
            </span>
          </div>

          <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em] uppercase">
            Redefining How Retail Reaches People.
          </h1>
        </div>
      </section>

      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                02 — About VOTRIT
              </p>
            </ScrollReveal>
            <ScrollReveal
              delay={0.1}
              className="lg:col-span-8 space-y-6 text-base sm:text-lg leading-relaxed text-muted"
            >
              <p>
                VOTRIT is a smart retail company focused on building a connected
                vending machine network across India.
              </p>
              <p>
                We believe accessing the vending business should not require
                individuals to independently manage every part of the setup.
              </p>
              <p>
                Through our franchise model, we aim to make vending business
                ownership more accessible by coordinating machine procurement,
                setup and business support.
              </p>
              <p>
                Our vision is to connect locations, customers and franchise
                owners through a technology-enabled retail network.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="border-b editorial-rule bg-surface">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <ScrollReveal>
              <div className="space-y-4 border-t editorial-rule pt-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  Our Mission
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  To make smart retail accessible through a scalable franchise
                  ecosystem.
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <div className="space-y-4 border-t editorial-rule pt-6">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                  Our Vision
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                  To establish a trusted vending machine network across India,
                  transforming how people access everyday products.
                </h2>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted mb-8">
              03 — Our Core Values
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((value, idx) => (
              <ScrollReveal key={value} delay={idx * 0.05}>
                <div className="rounded-2xl border editorial-rule bg-surface p-6">
                  <span className="font-mono text-xs text-muted">
                    0{idx + 1}
                  </span>
                  <p className="mt-4 text-lg font-semibold tracking-tight">
                    {value}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Ready to enter the smart retail business?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Explore our franchise opportunities and start your VOTRIT
              franchise.
            </p>
          </div>
          <Link
            href="/contact?type=franchise"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
          >
            Explore Franchise Opportunities <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
