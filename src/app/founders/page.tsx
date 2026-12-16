import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTransition } from "@/components/animations/PageTransition";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FOUNDERS } from "@/data/founders";
import { ArrowRight, User } from "lucide-react";

export const metadata: Metadata = {
  title: "Founders",
  description:
    "Meet the founding team behind VOTRIT — Chethas Rajil, Devang S Vinod, and Sharon CK.",
};

export default function FoundersPage() {
  return (
    <PageTransition>
      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="mb-10 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              01 — Leadership
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              Founding Team
            </span>
          </div>

          <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em] uppercase">
            Meet the Minds Behind VOTRIT.
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
            Driven by entrepreneurship. Built around innovation. Focused on
            transforming smart retail in India.
          </p>
        </div>
      </section>

      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {FOUNDERS.map((founder, idx) => (
              <ScrollReveal key={founder.id} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-3xl border editorial-rule bg-surface p-7 sm:p-8">
                  <div className="space-y-6">
                    {founder.id === "chethas-rajil" ||
                    founder.id === "devank-s-vinod" ||
                    founder.id === "sharon-ck" ? (
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border editorial-rule bg-background">
                        <Image
                          src={`/images/founders/${founder.id}.jpg`}
                          alt={founder.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover object-top"
                          priority
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border editorial-rule bg-background text-muted">
                        <User className="h-14 w-14 opacity-60" />
                      </div>
                    )}

                    <div>
                      <h2 className="text-2xl font-semibold tracking-tight">
                        {founder.name}
                      </h2>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-accent-text">
                        {founder.designation}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-muted">
                      {founder.bio}
                    </p>
                  </div>

                  <div className="mt-8 border-t editorial-rule pt-4 font-mono text-[11px] uppercase tracking-wider text-muted">
                    VOTRIT Founding Team
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <ScrollReveal className="lg:col-span-6 space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                Founders&apos; Vision
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight uppercase">
                Building More Than a Vending Network.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-6 space-y-6">
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                Our vision behind VOTRIT is to create a scalable smart retail
                ecosystem that makes vending business ownership more accessible.
                We want to connect technology, locations and entrepreneurs
                through a structured franchise network.
              </p>
              <Link
                href="/contact?type=franchise"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
              >
                Explore Franchise Opportunities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
