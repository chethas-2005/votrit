"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageTransition } from "@/components/animations/PageTransition";
import { SITE_CONFIG } from "@/data/site";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type EnquiryTab = "franchise" | "location" | "rental";

function ContactForm() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<EnquiryTab>("franchise");

  const [franchiseForm, setFranchiseForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    budget: "",
    machine_count: "",
    message: "",
  });

  const [locationForm, setLocationForm] = useState({
    organisation_name: "",
    contact_person: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    location_type: "",
    available_space: "",
    message: "",
  });

  const [rentalForm, setRentalForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    machine_type: "",
    location_type: "",
    rental_duration: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam === "location") {
      setActiveTab("location");
    } else if (typeParam === "rental") {
      setActiveTab("rental");
    } else if (typeParam === "franchise") {
      setActiveTab("franchise");
    }
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const payload =
      activeTab === "franchise"
        ? { enquiry_category: "franchise", ...franchiseForm }
        : activeTab === "location"
        ? { enquiry_category: "location", ...locationForm }
        : { enquiry_category: "rental", ...rentalForm };

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please check your inputs and try again.");
        return;
      }

      setStatus("success");
      setFranchiseForm({
        name: "",
        phone: "",
        email: "",
        city: "",
        state: "",
        budget: "",
        machine_count: "",
        message: "",
      });
      setLocationForm({
        organisation_name: "",
        contact_person: "",
        phone: "",
        email: "",
        city: "",
        state: "",
        location_type: "",
        available_space: "",
        message: "",
      });
      setRentalForm({
        name: "",
        phone: "",
        email: "",
        city: "",
        state: "",
        machine_type: "",
        location_type: "",
        rental_duration: "",
        message: "",
      });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <PageTransition>
      <section className="border-b editorial-rule">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="mb-10 flex items-center justify-between border-b editorial-rule pb-4">
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted">
              01 — Contact VOTRIT
            </span>
            <span className="font-mono text-xs tracking-[0.14em] uppercase text-muted">
              Franchise, Location &amp; Rental Enquiries
            </span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1] tracking-[-0.03em] uppercase">
                Let&apos;s Build Something Together.
              </h1>
              <p className="text-base leading-relaxed text-muted">
                Interested in owning a VOTRIT franchise, exploring a potential
                location, or renting a vending machine? Get in touch with our
                team.
              </p>

              <div className="space-y-2 border-t editorial-rule pt-6 text-sm">
                <p>
                  <span className="font-mono text-xs uppercase text-muted mr-3">
                    Email
                  </span>
                  {SITE_CONFIG.email}
                </p>
                <p>
                  <span className="font-mono text-xs uppercase text-muted mr-3">
                    Phone
                  </span>
                  {SITE_CONFIG.phone}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              {/* Three clearly separated enquiry options */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl border editorial-rule bg-surface p-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("franchise");
                    setStatus("idle");
                  }}
                  className={`rounded-xl px-4 py-3 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    activeTab === "franchise"
                      ? "bg-foreground text-background"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  A. Franchise Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("location");
                    setStatus("idle");
                  }}
                  className={`rounded-xl px-4 py-3 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    activeTab === "location"
                      ? "bg-foreground text-background"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  B. Location Enquiry
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("rental");
                    setStatus("idle");
                  }}
                  className={`rounded-xl px-4 py-3 text-xs font-medium tracking-[0.08em] uppercase transition-colors ${
                    activeTab === "rental"
                      ? "bg-foreground text-background"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  C. Machine Rental
                </button>
              </div>

              {status === "success" ? (
                <div className="rounded-2xl border editorial-rule bg-surface p-8 sm:p-10 space-y-4">
                  <CheckCircle2 className="h-8 w-8 text-accent-text" />
                  <h2 className="text-2xl font-semibold">
                    {activeTab === "franchise"
                      ? "Franchise Enquiry Received"
                      : activeTab === "location"
                      ? "Location Enquiry Received"
                      : "Machine Rental Enquiry Received"}
                  </h2>
                  <p className="text-sm text-muted">
                    Thank you for reaching out to VOTRIT. Our team will review
                    your details and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="rounded-full border editorial-rule px-5 py-2 text-xs font-mono uppercase tracking-wider hover:border-foreground"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : activeTab === "franchise" ? (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border editorial-rule bg-surface p-6 sm:p-8 space-y-5"
                >
                  <div className="border-b editorial-rule pb-3">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                      A. Franchise Enquiry
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      For individuals interested in owning a VOTRIT smart
                      vending franchise.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={franchiseForm.name}
                        onChange={(e) =>
                          setFranchiseForm({
                            ...franchiseForm,
                            name: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={franchiseForm.phone}
                        onChange={(e) =>
                          setFranchiseForm({
                            ...franchiseForm,
                            phone: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={franchiseForm.email}
                        onChange={(e) =>
                          setFranchiseForm({
                            ...franchiseForm,
                            email: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="you@domain.com"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={franchiseForm.city}
                        onChange={(e) =>
                          setFranchiseForm({
                            ...franchiseForm,
                            city: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={franchiseForm.state}
                        onChange={(e) =>
                          setFranchiseForm({
                            ...franchiseForm,
                            state: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="State"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Investment Budget
                      </label>
                      <input
                        type="text"
                        value={franchiseForm.budget}
                        onChange={(e) =>
                          setFranchiseForm({
                            ...franchiseForm,
                            budget: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="e.g. ₹5L – ₹15L"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Number of Machines Interested In
                      </label>
                      <input
                        type="text"
                        value={franchiseForm.machine_count}
                        onChange={(e) =>
                          setFranchiseForm({
                            ...franchiseForm,
                            machine_count: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="e.g. 1–5 machines"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                      Additional Message
                    </label>
                    <textarea
                      rows={4}
                      value={franchiseForm.message}
                      onChange={(e) =>
                        setFranchiseForm({
                          ...franchiseForm,
                          message: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                      placeholder="Tell us about your preferred location, timeline, or questions..."
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-red-500 font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors disabled:opacity-50"
                  >
                    {status === "submitting"
                      ? "Submitting..."
                      : "Submit Franchise Enquiry"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : activeTab === "location" ? (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border editorial-rule bg-surface p-6 sm:p-8 space-y-5"
                >
                  <div className="border-b editorial-rule pb-3">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                      B. Location Enquiry
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      For colleges, hospitals, companies and property owners
                      interested in hosting VOTRIT vending machines.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Organisation Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={locationForm.organisation_name}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            organisation_name: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="College, hospital, or company name"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        value={locationForm.contact_person}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            contact_person: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="Full name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={locationForm.phone}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            phone: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={locationForm.email}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            email: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="you@organisation.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={locationForm.city}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            city: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={locationForm.state}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            state: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="State"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Location Type *
                      </label>
                      <input
                        type="text"
                        required
                        value={locationForm.location_type}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            location_type: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="e.g. College, Hospital, Office"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Available Space
                      </label>
                      <input
                        type="text"
                        value={locationForm.available_space}
                        onChange={(e) =>
                          setLocationForm({
                            ...locationForm,
                            available_space: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="e.g. Lobby, Cafeteria"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                      Additional Information
                    </label>
                    <textarea
                      rows={4}
                      value={locationForm.message}
                      onChange={(e) =>
                        setLocationForm({
                          ...locationForm,
                          message: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                      placeholder="Share details about footfall or placement preferences..."
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-red-500 font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors disabled:opacity-50"
                  >
                    {status === "submitting"
                      ? "Submitting..."
                      : "Submit Location Enquiry"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border editorial-rule bg-surface p-6 sm:p-8 space-y-5"
                >
                  <div className="border-b editorial-rule pb-3">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent-text">
                      C. Machine Rental Enquiry
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      For businesses and institutions looking to rent a VOTRIT
                      vending machine.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={rentalForm.name}
                        onChange={(e) =>
                          setRentalForm({ ...rentalForm, name: e.target.value })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={rentalForm.phone}
                        onChange={(e) =>
                          setRentalForm({
                            ...rentalForm,
                            phone: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={rentalForm.email}
                        onChange={(e) =>
                          setRentalForm({
                            ...rentalForm,
                            email: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="you@domain.com"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={rentalForm.city}
                        onChange={(e) =>
                          setRentalForm({ ...rentalForm, city: e.target.value })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={rentalForm.state}
                        onChange={(e) =>
                          setRentalForm({
                            ...rentalForm,
                            state: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="State"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Machine Type Required *
                      </label>
                      <input
                        type="text"
                        required
                        value={rentalForm.machine_type}
                        onChange={(e) =>
                          setRentalForm({
                            ...rentalForm,
                            machine_type: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="e.g. Single-Door / Double-Door"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Type of Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={rentalForm.location_type}
                        onChange={(e) =>
                          setRentalForm({
                            ...rentalForm,
                            location_type: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="e.g. Office, Campus"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Expected Rental Duration
                      </label>
                      <input
                        type="text"
                        value={rentalForm.rental_duration}
                        onChange={(e) =>
                          setRentalForm({
                            ...rentalForm,
                            rental_duration: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                        placeholder="e.g. 6 months, 1 year"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                      Additional Message
                    </label>
                    <textarea
                      rows={4}
                      value={rentalForm.message}
                      onChange={(e) =>
                        setRentalForm({
                          ...rentalForm,
                          message: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border editorial-rule bg-background px-4 py-3 text-sm focus:outline-none focus:border-foreground"
                      placeholder="Tell us about your product requirements or installation timeline..."
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-red-500 font-medium">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-xs font-medium tracking-[0.12em] uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors disabled:opacity-50"
                  >
                    {status === "submitting"
                      ? "Submitting..."
                      : "Submit Rental Enquiry"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <ContactForm />
    </Suspense>
  );
}
