import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/animations/PageTransition";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ArrowRight, Briefcase, MapPin, MonitorSmartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Smart retail solutions for educational institutions, hospitals, corporate offices, shopping centres, and public spaces.",
};

const SOLUTIONS = [
  {
    number: "01",
    title: "Educational Institutions",
    description:
      "Convenient access to snacks and beverages for students and staff.",
  },
  {
    number: "02",
    title: "Hospitals",
    description:
      "Accessible vending solutions for patients, visitors and healthcare professionals.",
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
      "Convenient automated retail experiences for visitors.",
  },
  {
    number: "05",
    title: "Public Spaces",
    description:
      "Smart vending solutions for high-footfall environments.",
  },
];

const FRANCHISE_PROVIDES = [
  {
    title: "Franchise Guidance",
    description:
      "We explain the franchise model, investment requirements and onboarding process.",
  },
  {
    title: "Machine Arrangement",
    description:
      "We arrange the vending machine as part of your agreed franchise package. You don't need to independently search for machine suppliers.",
  },
  {
    title: "Location Assistance",
    description:
      "We help identify suitable locations based on availability and agreed franchise terms.",
  },
  {
    title: "Installation and Setup",
    description: "We coordinate machine installation and initial setup.",
  },
  {
    title: "Business Guidance",
    description:
      "We guide you through machine operations, product selection and basic business management.",
  },
  {
    title: "Ongoing Support",
    description:
      "We explain the operational and technical support available under your franchise agreement.",
  },
];

const LOCATION_DOES = [
  {
    title: "Location Information",
    description:
      "We collect basic information about your property and its location.",
  },
  {
    title: "Location Evaluation",
    description:
      "We evaluate the location based on visitor traffic, accessibility and business suitability.",
  },
  {
    title: "Machine Selection",
    description:
      "We identify suitable vending machine options based on the location and customer requirements.",
  },
  {
    title: "Placement Discussion",
    description:
      "We discuss available space, electricity requirements and commercial terms.",
  },
  {
    title: "Installation Coordination",
    description:
      "After approval and agreement, we coordinate machine placement and installation.",
  },
  {
    title: "Network Expansion",
    description:
      "Your location can become part of the growing VOTRIT smart retail network.",
  },
];

const RENTAL_PROVIDES = [
  {
    title: "Understand Your Requirements",
    description:
      "We understand where you plan to place the machine and what products you want to offer.",
  },
  {
    title: "Machine Selection",
    description:
      "We help identify a suitable vending machine based on your requirements.",
  },
  {
    title: "Rental Details",
    description:
      "We explain rental charges, deposit requirements, rental duration and other conditions.",
  },
  {
    title: "Delivery and Installation",
    description:
      "Once the rental agreement is confirmed, we coordinate machine delivery and installation as agreed.",
  },
  {
    title: "Operating Guidance",
    description:
      "We explain the basic machine operations, product management and payment process.",
  },
  {
    title: "Maintenance Information",
    description:
      "We clarify maintenance responsibilities and available technical support under the rental agreement.",
  },
];

export default function SolutionsPage() {
  return (
    <PageTransition>
      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="mb-10 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              01 — Smart Retail Solutions
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              Where VOTRIT Operates
            </span>
          </div>

          <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.98] tracking-[-0.03em] uppercase">
            Smart Retail Solutions for Every Location.
          </h1>
        </div>
      </section>

      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((item, idx) => (
              <ScrollReveal key={item.number} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border editorial-rule bg-surface p-7">
                  <div className="space-y-4">
                    <span className="font-mono text-xs text-muted">
                      {item.number}
                    </span>
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b editorial-rule bg-surface">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">
                Franchise Network
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Expanding the VOTRIT Network Through Franchise Ownership.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Franchise owners participate in expanding the VOTRIT network by
                operating smart vending units across high-footfall locations.
                Note: Commercial placement arrangements with property owners and
                institutions are separate from franchise ownership.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
              <Link
                href="/contact?type=franchise"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
              >
                Discuss a Franchise Opportunity
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact?type=location"
                className="inline-flex items-center gap-2 rounded-full border editorial-rule px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase hover:border-foreground transition-colors"
              >
                Location Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 1. NEW SOLUTION – FRANCHISE OPPORTUNITY */}
      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-12">
          <ScrollReveal>
            <div className="mb-8 flex items-center justify-between border-b editorial-rule pb-4">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                02 — Franchise Opportunity
              </span>
              <Briefcase className="h-4 w-4 text-accent-text" />
            </div>
            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Start Your Own VOTRIT Franchise.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Want to enter the vending machine business but don&apos;t know
                how to start?
              </p>
              <p className="text-base leading-relaxed text-muted">
                VOTRIT makes it simpler through our franchise model. We help
                arrange the vending machines, setup and business guidance so you
                can become part of our growing smart retail network.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FRANCHISE_PROVIDES.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border editorial-rule bg-surface p-6 space-y-2">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t editorial-rule pt-8">
              <p className="text-sm sm:text-base font-medium max-w-xl">
                &ldquo;Your journey into smart retail starts with the right
                setup. Become a VOTRIT franchise owner and grow with us.&rdquo;
              </p>
              <Link
                href="/contact?type=franchise"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors shrink-0"
              >
                <Briefcase className="h-4 w-4" />
                Explore Franchise Opportunities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. NEW SOLUTION – LOCATION ENQUIRY */}
      <section className="border-b editorial-rule bg-surface">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-12">
          <ScrollReveal>
            <div className="mb-8 flex items-center justify-between border-b editorial-rule pb-4">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                03 — Location Enquiry
              </span>
              <MapPin className="h-4 w-4 text-accent-text" />
            </div>
            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Have a Location? Let&apos;s Bring VOTRIT There.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Do you own or manage a college, hospital, office, shopping
                centre or commercial property?
              </p>
              <p className="text-base leading-relaxed text-muted">
                VOTRIT is expanding its vending machine network across India and
                welcomes enquiries from suitable locations.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LOCATION_DOES.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border editorial-rule bg-background p-6 space-y-2">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t editorial-rule pt-8">
              <p className="text-sm sm:text-base font-medium max-w-xl">
                &ldquo;Have a suitable space? Let&apos;s explore the possibility
                of bringing smart vending to your location.&rdquo;
              </p>
              <Link
                href="/contact?type=location"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors shrink-0"
              >
                <MapPin className="h-4 w-4" />
                Submit Location Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. NEW SOLUTION – MACHINE RENTAL */}
      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24 space-y-12">
          <ScrollReveal>
            <div className="mb-8 flex items-center justify-between border-b editorial-rule pb-4">
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
                04 — Machine Rental
              </span>
              <MonitorSmartphone className="h-4 w-4 text-accent-text" />
            </div>
            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
                Need a Vending Machine? Explore Rental Options.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Looking for a vending machine without purchasing one outright?
              </p>
              <p className="text-base leading-relaxed text-muted">
                VOTRIT offers machine rental arrangements for businesses,
                institutions and suitable locations based on their requirements.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {RENTAL_PROVIDES.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.04}>
                <div className="h-full rounded-2xl border editorial-rule bg-surface p-6 space-y-2">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t editorial-rule pt-8">
              <p className="text-sm sm:text-base font-medium max-w-xl">
                &ldquo;Get access to vending machine infrastructure through a
                rental arrangement that suits your requirements.&rdquo;
              </p>
              <Link
                href="/contact?type=rental"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors shrink-0"
              >
                <MonitorSmartphone className="h-4 w-4" />
                Enquire About Machine Rental
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
