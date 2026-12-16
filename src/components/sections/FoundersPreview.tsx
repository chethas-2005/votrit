import Link from "next/link";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FOUNDERS } from "@/data/founders";
import { ArrowRight, User } from "lucide-react";

export function FoundersPreview() {
  return (
    <section className="border-b editorial-rule">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal>
          <div className="mb-12 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              06 — Founders Preview
            </span>
            <Link
              href="/founders"
              className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.14em] uppercase hover:text-accent-text transition-colors"
            >
              Meet Our Founders <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <h2 className="max-w-3xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-[-0.02em] uppercase">
            Built by Founders. Driven by Innovation.
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FOUNDERS.map((founder, idx) => (
            <ScrollReveal key={founder.id} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border editorial-rule bg-surface p-6 sm:p-7">
                <div className="space-y-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border editorial-rule bg-background text-muted">
                    <User className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {founder.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent-text">
                      {founder.designation}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">
                    {founder.bio}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/founders"
            className="inline-flex items-center gap-2 rounded-full border editorial-rule px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
          >
            Meet Our Founders
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
