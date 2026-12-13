"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  Layers,
  Play,
  ShieldCheck,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

const aboutStoryItems = [
  {
    tag: "01 // FULL-STACK",
    text: "I'm a Full-Stack Developer passionate about turning ideas into meaningful digital products. I specialize in building modern, scalable, and responsive web applications using React.js, Next.js, TypeScript, Node.js, PostgreSQL, and Prisma ORM.",
  },
  {
    tag: "02 // ARCHITECTURE",
    text: "My approach combines frontend craftsmanship with solid backend architecture, focusing on creating seamless user experiences, reusable components, efficient database structures, and reliable API integrations. I enjoy solving complex problems, exploring modern technologies, and continuously improving the way applications are designed and developed.",
  },
  {
    tag: "03 // AI & VALUE",
    text: "Beyond traditional web development, I'm interested in emerging technologies, AI-powered workflows, and automation that simplify processes and improve productivity. I believe great software is more than just functional code — it's about building reliable, maintainable, and user-friendly solutions that deliver real value.",
  },
];

const statAccents = [
  {
    icon: Briefcase,
    arcPercent: 72,
    glow: "rgba(99, 102, 241, 0.28)",
    strokeStart: "#6366f1",
    strokeEnd: "#8b5cf6",
  },
  {
    icon: Layers,
    arcPercent: 84,
    glow: "rgba(139, 92, 246, 0.28)",
    strokeStart: "#8b5cf6",
    strokeEnd: "#06b6d4",
  },
  {
    icon: Cpu,
    arcPercent: 92,
    glow: "rgba(6, 182, 212, 0.28)",
    strokeStart: "#6366f1",
    strokeEnd: "#22d3ee",
  },
];

export function AboutSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { scrollTo } = useSmoothScroll();
  const [replayKey, setReplayKey] = useState(0);

  const lineTransition = (index: number) =>
    prefersReducedMotion
      ? undefined
      : {
          duration: 0.35,
          delay: 0.08 + index * 0.09,
          ease: [0.22, 1, 0.36, 1] as const,
        };

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      {/* Subtle radial backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-16 -z-10 h-[520px] w-[520px] rounded-full opacity-75"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.14) 0%, rgba(34,211,238,0.06) 45%, transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-10 max-w-4xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
            01 — About
          </p>
          <div className="overflow-hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="will-change-transform"
            >
              <h2 className="mt-2.5 font-display text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl">
                Engineering modern digital experiences with{" "}
                <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  purpose and precision.
                </span>
              </h2>
            </motion.div>
          </div>
        </div>

        {/* Tight 12-Col Balanced Composition (Zero wasted space) */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Cols: Editorial Story Spine */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative space-y-4 pl-6 sm:pl-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-[4px] top-5 w-[2px] rounded-full bg-gradient-to-b from-cyan-400 via-indigo-500/75 to-indigo-500/15"
              />
              {aboutStoryItems.map((item, index) => (
                <motion.div
                  key={item.tag}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 0.45,
                          delay: index * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="group/story relative rounded-xl border border-[var(--border)] bg-[var(--surface)]/55 px-4 py-3.5 transition-all duration-300 hover:border-cyan-400/35 hover:bg-[var(--surface)]/95 sm:px-5 sm:py-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-[17px] h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)] ring-4 ring-[var(--background)] transition-transform duration-300 group-hover/story:scale-125 sm:-left-[29px] sm:top-[19px]"
                  />
                  <p className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-cyan-400">
                    {item.tag}
                  </p>
                  <p className="text-sm leading-[1.75] text-[var(--muted)] sm:text-[15px]">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-4 w-4" />
                Available for On-Site · Hybrid · Remote
              </span>
              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/35 bg-indigo-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold text-cyan-300 transition hover:border-cyan-400/60 hover:bg-indigo-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Right 6 Cols: Interactive Config Window + 3 Orbital Arc Gauges */}
          <div className="flex flex-col gap-7 lg:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <SpotlightCard className="relative overflow-hidden border border-violet-500/25 bg-[#060812] p-0 shadow-[0_24px_64px_-20px_rgba(99,102,241,0.38)]">
                {!prefersReducedMotion ? (
                  <motion.div
                    aria-hidden="true"
                    animate={{ x: ["-100%", "200%"] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      repeatDelay: 2.4,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute top-0 z-20 h-[1.5px] w-1/2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                  />
                ) : null}

                {/* Editor Chrome */}
                <div className="flex items-center justify-between gap-3 border-b border-violet-500/25 bg-[#090c1a] px-5 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>

                  <span className="font-mono text-xs font-medium text-slate-300">
                    engineer.config.ts
                  </span>

                  <button
                    type="button"
                    onClick={() => setReplayKey((k) => k + 1)}
                    aria-label="Replay code animation"
                    className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 transition hover:border-cyan-400/50 hover:bg-indigo-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <Play className="h-2.5 w-2.5 fill-current" />
                    Run
                  </button>
                </div>

                {/* Animated Line-by-Line Code Body */}
                <div
                  key={replayKey}
                  className="px-5 py-4 font-mono text-xs leading-[1.75] text-slate-300 sm:px-6 sm:text-[13px]"
                >
                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(0)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      1
                    </span>
                    <span className="text-slate-500">
                      &#47;&#47; Core developer specification
                    </span>
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(1)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      2
                    </span>
                    <span>
                      <span className="text-[#a855f7]">export const</span>{" "}
                      <span className="text-[#22d3ee]">engineer</span> = &#123;
                    </span>
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(2)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      3
                    </span>
                    <span className="pl-5">
                      <span className="text-slate-400">name:</span>{" "}
                      <span className="text-[#4ade80]">
                        &quot;{profileData.name}&quot;
                      </span>
                      ,
                    </span>
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(3)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      4
                    </span>
                    <span className="pl-5">
                      <span className="text-slate-400">role:</span>{" "}
                      <span className="text-[#4ade80]">
                        &quot;Full Stack Developer&quot;
                      </span>
                      ,
                    </span>
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(4)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      5
                    </span>
                    <span className="pl-5">
                      <span className="text-slate-400">base:</span>{" "}
                      <span className="text-[#4ade80]">
                        &quot;{profileData.location}&quot;
                      </span>
                      ,
                    </span>
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(5)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      6
                    </span>
                    <span className="pl-5">
                      <span className="text-slate-400">nationality:</span>{" "}
                      <span className="text-[#4ade80]">
                        &quot;{profileData.nationality}&quot;
                      </span>
                      ,
                    </span>
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(6)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      7
                    </span>
                    <span className="pl-5">
                      <span className="text-slate-400">available:</span>{" "}
                      <span className="text-[#a855f7]">true</span>
                    </span>
                  </motion.div>

                  <motion.div
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -10 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={lineTransition(7)}
                    className="flex gap-4"
                  >
                    <span className="w-4 select-none text-right text-slate-600">
                      8
                    </span>
                    <span>
                      &#125;;
                      {!prefersReducedMotion ? (
                        <span
                          aria-hidden="true"
                          className="ml-1 inline-block h-[1.15em] w-[2px] translate-y-[2px] animate-pulse bg-cyan-400"
                        />
                      ) : null}
                    </span>
                  </motion.div>
                </div>

                {/* Animated Status Footer */}
                <motion.div
                  key={`status-${replayKey}`}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: 0.75 }}
                  className="flex items-center justify-between border-t border-violet-500/20 bg-[#090c1a]/90 px-5 py-2 font-mono text-[11px]"
                >
                  <span className="inline-flex items-center gap-2 text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                    Compiled · 0 errors
                  </span>
                  <span className="text-slate-500">TypeScript 5</span>
                </motion.div>
              </SpotlightCard>
            </motion.div>

            {/* Integrated 3 Orbital Arc Stat Gauges (Directly below editor, zero dead space!) */}
            <div className="grid grid-cols-3 gap-3 sm:gap-5">
              {profileData.stats.map((stat, idx) => {
                const accent = statAccents[idx % statAccents.length];
                const Icon = accent.icon;
                const radius = 44;
                const circumference = 2 * Math.PI * radius;
                const dashOffset =
                  circumference - (circumference * accent.arcPercent) / 100;

                return (
                  <motion.div
                    key={stat.label}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 14 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex flex-col items-center text-center"
                  >
                    <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full opacity-75 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background: `radial-gradient(circle, ${accent.glow} 0%, transparent 70%)`,
                        }}
                      />

                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-1 rounded-full border border-dashed border-[var(--border-strong)] ${
                          !prefersReducedMotion
                            ? "animate-[spin_36s_linear_infinite] will-change-transform"
                            : ""
                        }`}
                      />

                      <svg
                        viewBox="0 0 104 104"
                        className="absolute inset-0 h-full w-full -rotate-90"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient
                            id={`statGrad-${idx}`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor={accent.strokeStart} />
                            <stop offset="100%" stopColor={accent.strokeEnd} />
                          </linearGradient>
                        </defs>
                        <circle
                          cx="52"
                          cy="52"
                          r={radius}
                          fill="none"
                          stroke="currentColor"
                          strokeOpacity="0.08"
                          strokeWidth="3"
                        />
                        <motion.circle
                          cx="52"
                          cy="52"
                          r={radius}
                          fill="none"
                          stroke={`url(#statGrad-${idx})`}
                          strokeWidth="3.5"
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
                            duration: 1.15,
                            delay: idx * 0.1,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        />
                      </svg>

                      <div className="relative z-10 flex flex-col items-center">
                        <Icon className="mb-0.5 h-3.5 w-3.5 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />
                        <div className="bg-gradient-to-r from-[var(--foreground)] via-indigo-400 to-cyan-400 bg-clip-text font-display text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                          <AnimatedCounter
                            value={stat.value}
                            suffix={stat.suffix}
                          />
                        </div>
                      </div>
                    </div>

                    <h3 className="mt-2.5 font-display text-xs font-bold tracking-tight text-[var(--foreground)] sm:text-sm">
                      {stat.label}
                    </h3>
                    <p className="mt-1 max-w-[165px] text-[10px] leading-snug text-[var(--muted)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-1">
                      {stat.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
