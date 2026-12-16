import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { VotritLogo } from "@/components/ui/VotritLogo";

export function Footer() {
  return (
    <footer className="border-t editorial-rule bg-background">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center text-foreground">
              <VotritLogo className="h-6 w-auto" />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-accent-text transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/machines" className="hover:text-accent-text transition-colors">
                  Machines
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="hover:text-accent-text transition-colors">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/founders" className="hover:text-accent-text transition-colors">
                  Founders
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent-text transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Connect
            </p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 hover:text-accent-text transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 text-[#E4405F] transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 hover:text-accent-text transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-[#25D366] transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 12.99 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.48 11.15 9.61 11.01 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
                  </svg>
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group inline-flex items-center gap-2.5 text-muted hover:text-foreground transition-colors"
                >
                  <Mail className="h-4 w-4 text-accent-text transition-transform group-hover:scale-110" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t editorial-rule pt-8 text-xs text-muted">
          <p>{SITE_CONFIG.copyright}</p>
          <p className="font-mono tracking-wider uppercase">
            07 — Smart Vending &amp; Retail Technology
          </p>
        </div>
      </div>
    </footer>
  );
}
