"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navItems } from "@/data/navigation";
import { profileData } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useTheme } from "@/components/ui/ThemeProvider";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

export function Navbar() {
  const sectionIds = useMemo(() => navItems.map((item) => item.id), []);
  const activeId = useActiveSection(sectionIds);
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string): void => {
    setMobileOpen(false);
    scrollTo(id);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 flex flex-col items-center px-4 sm:top-5">
      <motion.nav
        aria-label="Primary navigation"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="luxury-card pointer-events-auto relative flex w-full max-w-4xl items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--glass)] px-2.5 py-2 backdrop-blur-md sm:px-3.5"
      >
        {/* Top specular highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {/* Brand monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="group flex items-center gap-2.5 rounded-full px-1.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 font-display text-[11px] font-bold tracking-wider text-white shadow-[0_0_24px_rgba(99,102,241,0.42)] transition-transform duration-300 group-hover:scale-105">
            {profileData.monogram}
          </span>
          <span className="hidden font-display text-[13px] font-semibold tracking-tight text-[var(--foreground)] sm:inline">
            {profileData.shortName}
          </span>
        </a>

        {/* Desktop floating section pills */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[12px] font-medium tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    isActive
                      ? "text-white"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 shadow-[0_4px_18px_-2px_rgba(99,102,241,0.5)]"
                    />
                  ) : null}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition hover:border-indigo-400/40 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {theme === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <MagneticButton className="hidden sm:inline-block" cursorText="Hire">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("contact");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--foreground)] px-4 py-1.5 text-xs font-semibold text-[var(--background)] shadow-sm transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
            >
              Hire Me
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="luxury-card pointer-events-auto mt-2 w-full max-w-4xl rounded-3xl border border-[var(--border)] bg-[var(--glass)] p-4 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition",
                        isActive
                          ? "bg-gradient-to-r from-indigo-500/20 to-cyan-500/15 text-[var(--foreground)]"
                          : "text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("contact");
              }}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-4 py-3 text-sm font-semibold text-white"
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
