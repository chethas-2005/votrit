"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { VotritLogo } from "@/components/ui/VotritLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/machines", label: "Machines" },
  { href: "/solutions", label: "Solutions" },
  { href: "/founders", label: "Founders" },
  { href: "/contact", label: "Contact" },
];

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

export function Navbar() {
  const pathname = usePathname();
  const dark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("votrit-theme", next ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b editorial-rule bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="flex items-center text-foreground">
          <VotritLogo className="h-6 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-medium tracking-[0.12em] uppercase transition-colors ${
                  active
                    ? "text-foreground underline underline-offset-8 decoration-accent decoration-2"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-full border editorial-rule text-muted hover:text-foreground transition-colors"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            href="/contact?type=franchise"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium tracking-wider uppercase text-background hover:bg-accent hover:text-accent-ink transition-colors"
          >
            Explore Franchise Opportunities
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border editorial-rule"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t editorial-rule bg-background px-5 py-6">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium tracking-[0.12em] uppercase text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact?type=franchise"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium tracking-wider uppercase text-background"
            >
              Explore Franchise Opportunities
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
