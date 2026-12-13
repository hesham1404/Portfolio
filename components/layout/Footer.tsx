"use client";

import { ArrowUp } from "lucide-react";
import { profileData } from "@/data/profile";
import { navItems } from "@/data/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const currentYear = 2026;

  return (
    <footer className="relative mt-8 bg-[var(--background)]">
      <div className="section-divider mx-auto max-w-6xl" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row">
        <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 font-display text-[11px] font-bold text-white">
              {profileData.monogram}
            </span>
            <span className="font-display text-sm font-semibold tracking-tight text-[var(--foreground)]">
              {profileData.name}
            </span>
          </div>
          <p className="text-xs text-[var(--muted)]">
            &copy; {currentYear} {profileData.name}. Engineered in{" "}
            {profileData.location}.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="hidden gap-6 sm:flex">
          {navItems.slice(1, 6).map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.id);
              }}
              className="text-xs font-medium text-[var(--muted)] transition hover:text-[var(--foreground)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <MagneticButton cursorText="Top">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--foreground)] transition hover:border-indigo-400/50 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </MagneticButton>
      </div>
    </footer>
  );
}
