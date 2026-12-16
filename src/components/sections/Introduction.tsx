import { ScrollReveal } from "@/components/animations/ScrollReveal";

const BUSINESS_STEPS = [
  {
    number: "01",
    title: "Join VOTRIT",
    description:
      "Choose a suitable franchise opportunity and complete the onboarding process.",
  },
  {
    number: "02",
    title: "We Arrange the Setup",
    description:
      "VOTRIT coordinates the vending machine procurement and setup as part of the franchise arrangement.",
  },
  {
    number: "03",
    title: "Become Part of the Network",
    description:
      "Establish your vending business under the VOTRIT brand and grow within our smart retail network.",
  },
];

export function Introduction() {
  return (
    <section id="business-model" className="border-b editorial-rule">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <ScrollReveal>
          <div className="mb-12 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              02 — The Business Model
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              VOTRIT Franchise Model
            </span>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end mb-16">
          <ScrollReveal className="lg:col-span-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.06] tracking-[-0.02em] uppercase">
              Not Just a Machine.
              <br />
              A Business Opportunity.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <p className="text-base sm:text-lg leading-relaxed text-muted">
              Starting a vending business independently can involve machine
              procurement, location selection, setup and operational planning.
              VOTRIT brings these elements together through a franchise-based
              business model.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BUSINESS_STEPS.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border editorial-rule bg-surface p-7">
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
                  Step {step.number} / 03
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
