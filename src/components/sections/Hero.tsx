"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowDown, MapPin, Building2, GraduationCap, Hospital } from "lucide-react";

const PLACEMENT_ENVIRONMENTS = [
  { label: "Colleges & Campuses", icon: GraduationCap },
  { label: "Hospitals & Clinics", icon: Hospital },
  { label: "Corporate Offices", icon: Building2 },
  { label: "Shopping Centres & Public Spaces", icon: MapPin },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative border-b editorial-rule overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 lg:py-28">
        <div className="hero-stagger mb-10 flex items-center justify-between border-b editorial-rule pb-4">
          <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
            01 — VOTRIT Franchise Network
          </span>
          <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-muted">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Smart Retail Franchise
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-8">
            <h1 className="hero-stagger text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.96] tracking-[-0.03em] uppercase">
              Own a Vending Business.
              <br />
              <span className="text-muted">We&apos;ll Help Build It.</span>
            </h1>

            <p className="hero-stagger max-w-2xl text-base sm:text-lg leading-relaxed text-muted">
              VOTRIT makes entering the vending machine business simpler through
              a structured franchise model. We help arrange the machines, setup
              and business infrastructure so you can become part of our growing
              smart retail network.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact?type=franchise"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
              >
                Explore Franchise Opportunities
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#business-model"
                className="inline-flex items-center gap-2 rounded-full border editorial-rule px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
              >
                How It Works
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="hero-stagger lg:col-span-4">
            <div className="rounded-2xl border editorial-rule bg-surface p-6 space-y-5">
              <div className="flex items-center justify-between border-b editorial-rule pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  India Smart Retail Network
                </span>
                <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-ink">
                  Franchise Model
                </span>
              </div>

              <div className="space-y-3">
                {PLACEMENT_ENVIRONMENTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border editorial-rule bg-background px-4 py-3 text-sm"
                    >
                      <Icon className="h-4 w-4 text-accent-text shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
