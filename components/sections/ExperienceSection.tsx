"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Briefcase,
  Bug,
  Calendar,
  ClipboardCheck,
  FileText,
  MapPin,
  MonitorSmartphone,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { experienceData } from "@/data/experience";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechLogo, type TechLogoId } from "@/components/ui/TechLogos";
import { TextReveal } from "@/components/ui/TextReveal";

const stackLogoMap: Record<string, TechLogoId> = {
  "Next.js": "nextjs",
  "React.js": "react",
  TypeScript: "typescript",
  "REST APIs": "rest",
  Prisma: "prisma",
  PostgreSQL: "postgresql",
  Solidity: "ethereum",
  n8n: "n8n",
};

const qaIconMap: Record<string, LucideIcon> = {
  "Manual Testing": ClipboardCheck,
  "Functional QA": ShieldCheck,
  "Regression Testing": RefreshCw,
  "Usability Testing": MonitorSmartphone,
  "Bug Reporting": Bug,
  "Test Documentation": FileText,
};

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScale = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
  });

  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
            03 — Experience
          </p>
          <TextReveal
            text="My Professional Path"
            className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl"
          />
        </div>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-[var(--border)] sm:left-4"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReducedMotion ? 1 : lineScale }}
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-500 via-violet-500 to-cyan-400 shadow-[0_0_16px_rgba(99,102,241,0.65)] will-change-transform sm:left-4"
          />

          <div className="space-y-8">
            {experienceData.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-cyan-400 bg-[var(--background)] shadow-[0_0_14px_rgba(34,211,238,0.6)] sm:-left-[37px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                </span>

                <SpotlightCard className="p-7 sm:p-9" enableTilt={false}>
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Left metadata column */}
                    <div className="border-b border-[var(--border)] pb-6 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-300">
                        <Briefcase className="h-3 w-3" />
                        {exp.type}
                      </span>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-cyan-400">
                        {exp.company}
                      </p>

                      <div className="mt-5 space-y-2 text-xs text-[var(--muted)]">
                        <p className="flex items-center gap-2 font-mono text-[var(--foreground)]">
                          <Calendar className="h-3.5 w-3.5 text-indigo-400" />
                          {exp.period}
                        </p>
                        <p className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                          {exp.location}
                        </p>
                      </div>
                    </div>

                    {/* Right deliverables column */}
                    <div className="lg:col-span-8">
                      <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                        {exp.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {exp.highlights.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--foreground)]/90"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2.5">
                        {exp.stack.map((tech) => {
                          const logoId = stackLogoMap[tech];
                          const QaIcon = qaIconMap[tech] ?? ShieldCheck;
                          return (
                            <span
                              key={tech}
                              tabIndex={0}
                              aria-label={tech}
                              title={tech}
                              className="group/tech relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)]/80 text-[var(--foreground)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_6px_18px_-6px_rgba(34,211,238,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                            >
                              {logoId ? (
                                <TechLogo id={logoId} className="h-[18px] w-[18px]" />
                              ) : (
                                <QaIcon className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                              )}
                              <span className="sr-only">{tech}</span>
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--foreground)] opacity-0 shadow-lg transition-opacity duration-150 group-hover/tech:opacity-100 group-focus-visible/tech:opacity-100"
                              >
                                {tech}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
