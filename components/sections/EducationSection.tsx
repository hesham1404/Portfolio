"use client";

import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { educationData } from "@/data/education";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TextReveal } from "@/components/ui/TextReveal";

export function EducationSection() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (circumference * 81) / 100;

  return (
    <section id="education" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
            05 — Education
          </p>
          <TextReveal
            text="Academic Background"
            className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl"
          />
        </div>

        <div className="space-y-6">
          {educationData.map((edu) => (
            <motion.div
              key={edu.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <SpotlightCard
                enableTilt={false}
                className="group/edu relative overflow-hidden rounded-3xl p-6 sm:p-9"
              >
                {/* Top subtle gradient rim */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-8 top-0 h-[2px] w-16 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-500 transition-all duration-500 ease-out group-hover/edu:left-0 group-hover/edu:w-full"
                />

                <div className="grid grid-cols-1 items-center gap-8 pt-3 lg:grid-cols-12">
                  {/* Left 8 Cols: Degree & Highlights */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {edu.degree}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)]/70 px-3 py-1 font-mono text-[11px] text-[var(--foreground)]">
                        <Calendar className="h-3 w-3 text-indigo-400" />
                        {edu.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                      {edu.field}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <p className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-sm font-semibold text-transparent sm:text-base">
                        {edu.institution}
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
                        <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                        {edu.location}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5 border-l border-indigo-500/30 pl-4">
                      {edu.highlights.map((item) => (
                        <li
                          key={item}
                          className="relative text-sm leading-relaxed text-[var(--muted)]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -left-[20px] top-2 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right 4 Cols: Cute Compact CGPA Medallion */}
                  <div className="lg:col-span-4">
                    <div className="group/cgpa relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-b from-indigo-500/12 via-[var(--background)]/70 to-cyan-500/10 p-6 text-center transition-transform duration-300 hover:-translate-y-1">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 h-28 w-28 rounded-full bg-cyan-400/15 blur-2xl"
                      />

                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[var(--surface)]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                        <Sparkles className="h-3 w-3 text-indigo-400" />
                        CGPA
                      </div>

                      {/* Cute Compact Ring */}
                      <div className="relative my-4 flex h-24 w-24 items-center justify-center">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-cyan-400/30"
                        />
                        <svg
                          viewBox="0 0 92 92"
                          className="absolute inset-0 h-full w-full -rotate-90"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient
                              id="eduMiniCgpaGrad"
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="100%"
                            >
                              <stop offset="0%" stopColor="#6366f1" />
                              <stop offset="55%" stopColor="#8b5cf6" />
                              <stop offset="100%" stopColor="#22d3ee" />
                            </linearGradient>
                          </defs>
                          <circle
                            cx="46"
                            cy="46"
                            r={radius}
                            fill="none"
                            stroke="currentColor"
                            strokeOpacity="0.08"
                            strokeWidth="5.5"
                          />
                          <motion.circle
                            cx="46"
                            cy="46"
                            r={radius}
                            fill="none"
                            stroke="url(#eduMiniCgpaGrad)"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            initial={
                              prefersReducedMotion
                                ? { strokeDashoffset: dashOffset }
                                : { strokeDashoffset: circumference }
                            }
                            whileInView={{ strokeDashoffset: dashOffset }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{
                              duration: 1.05,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          />
                        </svg>

                        <div className="relative z-10 flex flex-col items-center">
                          <span className="bg-gradient-to-r from-[var(--foreground)] via-indigo-400 to-cyan-400 bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent">
                            8.1
                          </span>
                          <span className="font-mono text-[9px] font-semibold text-[var(--muted)]">
                            / 10
                          </span>
                        </div>
                      </div>

                      <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--foreground)]">
                        <Award className="h-3.5 w-3.5 text-cyan-400" />
                        {edu.gpa}
                      </p>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
