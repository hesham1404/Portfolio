"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  Sparkles,
} from "lucide-react";
import { profileData, type SocialLink } from "@/data/profile";
import {
  useHasFinePointer,
  usePrefersReducedMotion,
} from "@/hooks/useMediaQuery";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechLogo, type TechLogoId } from "@/components/ui/TechLogos";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

const heroStackMeta: { name: string; logo: TechLogoId }[] = [
  { name: "React", logo: "react" },
  { name: "Next.js", logo: "nextjs" },
  { name: "TypeScript", logo: "typescript" },
  { name: "Blockchain", logo: "ethereum" },
  { name: "AI Automation", logo: "ai-automation" },
];

function SocialIcon({ type }: { type: SocialLink["icon"] }) {
  switch (type) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    case "mail":
      return <Mail className="h-4 w-4" />;
  }
}

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasFinePointer = useHasFinePointer();
  const { scrollTo } = useSmoothScroll();
  const [stackIndex, setStackIndex] = useState(0);
  const stageRef = useRef<HTMLElement | null>(null);

  const mouseX = useMotionValue(500);
  const mouseY = useMotionValue(320);

  const interactiveGlow = useMotionTemplate`radial-gradient(560px circle at ${mouseX}px ${mouseY}px, rgba(99, 102, 241, 0.14), rgba(34, 211, 238, 0.06) 42%, transparent 72%)`;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setStackIndex((prev) => (prev + 1) % profileData.rotatingStack.length);
    }, 2100);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const handleMouseMove = (event: MouseEvent<HTMLElement>): void => {
    if (!hasFinePointer || prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const activeStack =
    heroStackMeta[stackIndex % heroStackMeta.length] ?? heroStackMeta[0];

  return (
    <section
      ref={stageRef}
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pb-14 pt-28 sm:pb-16 sm:pt-32"
    >
      {/* Pre-softened cosmic atmosphere + pointer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-[-120px] h-[680px] w-[920px] -translate-x-1/2 rounded-full opacity-80"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(99,102,241,0.22) 0%, rgba(139,92,246,0.09) 42%, transparent 72%)",
          }}
        />
        <div
          className="absolute bottom-[-160px] right-[-120px] h-[560px] w-[560px] rounded-full opacity-75"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.16) 0%, transparent 70%)",
          }}
        />
        <div className="hero-grid absolute inset-0 opacity-55" />
        {hasFinePointer && !prefersReducedMotion ? (
          <motion.div
            className="absolute inset-0"
            style={{ background: interactiveGlow }}
          />
        ) : null}
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-12 px-6">
        {/* Availability status badge */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-emerald-400">
              {profileData.availability}
            </span>
          </span>
        </motion.div>

        {/* Centerpiece: Asymmetric Monumental Name + Interactive 3D Developer Pass */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Cols: Monumental Typography & Kinetic Stack */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.04 }}
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{profileData.title}</span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 font-display text-5xl font-bold leading-[0.96] tracking-[-0.04em] text-[var(--foreground)] sm:text-7xl lg:text-[5rem]"
            >
              <span className="block">Mohamed Sali</span>
              <span className="mt-1 block bg-gradient-to-r from-[var(--foreground)] via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Hesham A
              </span>
            </motion.h1>

            {/* Zero-gap kinetic specialty statement + interactive brand-logo chips */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="mt-7 space-y-4"
            >
              <div className="flex items-center gap-3 border-l-2 border-indigo-500/70 pl-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--muted)]">
                  Crafting
                </span>

                <div
                  aria-live="polite"
                  className="relative flex h-8 min-w-[200px] items-center overflow-hidden"
                >
                  {prefersReducedMotion ? (
                    <span className="inline-flex items-center gap-2 font-display text-lg font-semibold text-cyan-300">
                      <TechLogo id={activeStack.logo} className="h-4 w-4" />
                      {profileData.rotatingStack.join(" · ")}
                    </span>
                  ) : (
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={activeStack.name}
                        initial={{ y: 18, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -18, opacity: 0 }}
                        transition={{
                          duration: 0.32,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[var(--foreground)] via-indigo-400 to-cyan-400 bg-clip-text font-display text-lg font-bold tracking-tight text-transparent sm:text-xl"
                      >
                        <TechLogo
                          id={activeStack.logo}
                          className="h-5 w-5 shrink-0"
                        />
                        {activeStack.name}
                      </motion.span>
                    </AnimatePresence>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {heroStackMeta.map((item, idx) => {
                  const isActive = !prefersReducedMotion && idx === stackIndex;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setStackIndex(idx)}
                      className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                        isActive
                          ? "border-cyan-400/50 text-[var(--foreground)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-indigo-400/40 hover:text-[var(--foreground)]"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="heroStackActivePill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-500/25 via-violet-500/20 to-cyan-500/25"
                        />
                      ) : null}
                      <TechLogo id={item.logo} className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Editorial Tagline */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-7 max-w-xl text-base leading-[1.75] text-[var(--muted)] sm:text-lg"
            >
              {profileData.tagline}
            </motion.p>

            {/* Actions */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton cursorText="Explore">
                <button
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_40px_-10px_rgba(99,102,241,0.72)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  View Projects
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </MagneticButton>

              <MagneticButton cursorText="PDF">
                <a
                  href={profileData.resumeUrl}
                  download="Mohamed_Sali_Hesham_Full_Stack_Developer.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--foreground)] transition hover:border-indigo-400/50 hover:bg-indigo-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <Download className="h-4 w-4 text-cyan-400" />
                  Download Resume
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right 5 Cols: Clean Framed Portrait Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:ml-auto"
          >
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 -z-10 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(99,102,241,0.24) 0%, rgba(34,211,238,0.14) 45%, transparent 72%)",
              }}
            />

            <SpotlightCard className="p-3">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] border border-white/10">
                <Image
                  src={profileData.avatarUrl}
                  alt={`Portrait of ${profileData.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 360px, 380px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#03050c]/75 via-transparent to-transparent" />
              </div>

              <div className="mt-3 flex items-center justify-between px-3 py-2">
                <div>
                  <p className="font-display text-sm font-bold text-[var(--foreground)]">
                    {profileData.shortName}
                  </p>
                  <p className="text-xs text-cyan-400">{profileData.title}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  READY
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        {/* Bottom Dock: Social Icons + Smooth Scroll Cue */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38 }}
          className="flex flex-wrap items-center justify-between gap-4 pt-4"
        >
          <div className="flex items-center gap-2.5">
            {profileData.socials.map((social) => (
              <MagneticButton key={social.label} strength={0.2}>
                <a
                  href={social.href}
                  target={social.icon === "mail" ? undefined : "_blank"}
                  rel={
                    social.icon === "mail" ? undefined : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--muted)] transition hover:border-indigo-400/50 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <SocialIcon type={social.icon} />
                  <span className="hidden sm:inline">{social.label}</span>
                </a>
              </MagneticButton>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTo("about")}
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] transition hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            <span>Scroll to explore</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] transition group-hover:translate-y-0.5 group-hover:border-cyan-400/50">
              <ArrowDown className="h-3.5 w-3.5" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
