import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight } from "lucide-react";

export function Franchise() {
  return (
    <section className="border-b editorial-rule bg-surface">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal>
          <div className="mb-12 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              05 — Franchise Opportunity
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-accent-text">
              Start Your Vending Business
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <ScrollReveal className="lg:col-span-7">
            <h2 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.03em] uppercase">
              Own Your Place in the Future of Retail.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-6">
            <p className="text-sm sm:text-base leading-relaxed text-muted">
              You don&apos;t need to start from scratch or independently
              purchase vending equipment. With VOTRIT&apos;s franchise model,
              you can enter the smart retail business with a structured setup
              process and support from our team.
            </p>
            <Link
              href="/contact?type=franchise"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
            >
              Become a Franchise Owner
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
