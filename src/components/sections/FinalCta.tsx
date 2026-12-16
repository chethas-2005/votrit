import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight } from "lucide-react";

export function FinalCta() {
  return (
    <section className="bg-foreground text-background">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
        <ScrollReveal>
          <div className="mb-12 flex items-center justify-between border-b border-background/15 pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-background/60">
              07 — Start Your Journey
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-accent">
              VOTRIT Franchise Network
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <ScrollReveal className="lg:col-span-7">
            <h2 className="text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.03em] uppercase">
              Your Next Business Opportunity{" "}
              <span className="text-accent">Starts Here.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed text-background/75">
              Be part of VOTRIT&apos;s growing smart retail vision. Explore
              franchise opportunities and take your first step into the vending
              business.
            </p>
            <Link
              href="/contact?type=franchise"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-accent-ink hover:opacity-90 transition-opacity"
            >
              Apply for a Franchise
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
