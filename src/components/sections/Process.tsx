import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PROCESS_STEPS } from "@/data/site";

export function Process() {
  return (
    <section className="border-b editorial-rule">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal>
          <div className="mb-12 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              05 — How It Works
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              Four-Step Experience
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border editorial-rule bg-surface p-6 sm:p-7">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-accent-ink">
                    {step.number}
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
                <div className="mt-8 border-t editorial-rule pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Step {step.number} / 04
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
