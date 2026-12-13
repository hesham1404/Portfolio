"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { skillGroups, type SkillItem } from "@/data/skills";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { TechLogo } from "@/components/ui/TechLogos";
import { TextReveal } from "@/components/ui/TextReveal";

interface GalaxySkill extends SkillItem {
  groupId: string;
  groupTitle: string;
  ring: 1 | 2 | 3;
  angleDeg: number;
}

const RING_1_NAMES = new Set([
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Python",
]);

const RING_2_NAMES = new Set([
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Node.js",
  "REST APIs",
  "SQL",
  "MySQL",
  "PostgreSQL",
  "Prisma ORM",
]);

const DEFAULT_ROLES: Record<string, string> = {
  HTML5: "Semantic & accessible markup",
  CSS3: "Modern layout & fluid styling",
  "React.js": "Component-driven UI engineering",
  "Next.js": "App Router, SSR & full-stack",
  "Tailwind CSS": "Rapid utility-first design systems",
  Python: "Scripting, logic & automation",
  JavaScript: "Dynamic web & async runtimes",
  TypeScript: "End-to-end strict type safety",
  SQL: "Relational queries & aggregation",
  "Node.js": "Server-side JavaScript runtime",
  "REST APIs": "Type-safe API architecture",
  MySQL: "Structured relational databases",
  PostgreSQL: "Scalable production SQL engine",
  "Prisma ORM": "Type-safe schema & migrations",
  "VS Code": "Primary engineering workspace",
  Git: "Branching & clean commit workflows",
  GitHub: "Collaboration, PRs & CI pipelines",
  Postman: "API testing & collection suites",
  Vercel: "Zero-config edge deployments",
  n8n: "Visual workflow orchestration",
  Antigravity: "Agentic AI engineering workflow",
  Canva: "Visual assets & UI prototyping",
  Cloudinary: "Cloud media storage & image optimization",
};

export function SkillsSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeGroupId, setActiveGroupId] = useState<string>("all");
  const [hoveredSkill, setHoveredSkill] = useState<GalaxySkill | null>(null);

  const galaxySkills = useMemo<GalaxySkill[]>(() => {
    const flat: Array<SkillItem & { groupId: string; groupTitle: string }> = [];
    for (const group of skillGroups) {
      for (const item of group.items) {
        flat.push({
          ...item,
          role: item.role ?? DEFAULT_ROLES[item.name] ?? group.title,
          groupId: group.id,
          groupTitle: group.title,
        });
      }
    }

    const r1 = flat.filter((item) => RING_1_NAMES.has(item.name));
    const r2 = flat.filter((item) => RING_2_NAMES.has(item.name));
    const r3 = flat.filter(
      (item) => !RING_1_NAMES.has(item.name) && !RING_2_NAMES.has(item.name)
    );

    const assignAngles = (
      items: typeof flat,
      ring: 1 | 2 | 3,
      offsetDeg: number
    ): GalaxySkill[] =>
      items.map((item, idx) => ({
        ...item,
        ring,
        angleDeg: offsetDeg + (idx * 360) / items.length,
      }));

    return [
      ...assignAngles(r1, 1, -90),
      ...assignAngles(r2, 2, -70),
      ...assignAngles(r3, 3, -90),
    ];
  }, []);

  const filterTabs = useMemo(
    () => [
      { id: "all", label: `All (${galaxySkills.length})` },
      ...skillGroups.map((group) => ({
        id: group.id,
        label: group.title.split(" ")[0],
      })),
    ],
    [galaxySkills.length]
  );

  const activeGroup = skillGroups.find((g) => g.id === activeGroupId);

  const centerReadout = hoveredSkill
    ? {
        logo: hoveredSkill.logo,
        glow: hoveredSkill.glow,
        badge: hoveredSkill.groupTitle,
        title: hoveredSkill.name,
        subtitle: hoveredSkill.role ?? "",
      }
    : activeGroup
      ? {
          logo: activeGroup.items[0]?.logo ?? ("antigravity" as const),
          glow: activeGroup.items[0]?.glow ?? "rgba(99,102,241,0.35)",
          badge: `${activeGroup.items.length} Skills`,
          title: activeGroup.title,
          subtitle: activeGroup.subtitle,
        }
      : {
          logo: "antigravity" as const,
          glow: "rgba(99,102,241,0.38)",
          badge: `${galaxySkills.length} Technologies`,
          title: "Full-Stack Galaxy",
          subtitle: "Hover any orb or filter by discipline",
        };

  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle radial cosmic aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.13) 0%, rgba(34,211,238,0.06) 42%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6">
        {/* Header + minimal underline category filter */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="min-w-0 flex-1 lg:max-w-xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
              02 — Technologies &amp; Tools
            </p>
            <TextReveal
              text="The tools behind every build."
              className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl"
            />
          </div>

          <div
            role="tablist"
            aria-label="Highlight skill categories in galaxy"
            className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:flex-nowrap sm:border-b sm:border-[var(--border)] lg:shrink-0 xl:gap-x-5"
          >
            {filterTabs.map((tab) => {
              const isActive = activeGroupId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveGroupId(tab.id);
                    setHoveredSkill(null);
                  }}
                  className={cn(
                    "relative whitespace-nowrap pb-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:pb-3",
                    isActive
                      ? "text-cyan-400"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  )}
                >
                  {tab.label}
                  {isActive ? (
                    <motion.span
                      layoutId="skillFilterUnderline"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-indigo-500 to-cyan-400 sm:-bottom-px"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop & Tablet: Complete 26-Skill 3-Ring Orbital Solar System */}
        <div className="relative mx-auto mt-10 hidden h-[740px] w-full max-w-[820px] items-center justify-center md:flex">
          <div className="relative flex h-[740px] w-[740px] scale-[0.86] items-center justify-center lg:scale-100">
            {/* Subtle constellation radial crosshairs */}
            <svg
              aria-hidden="true"
              viewBox="0 0 740 740"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
            >
              <line
                x1="370"
                y1="24"
                x2="370"
                y2="716"
                stroke="url(#constellationGrad)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <line
                x1="24"
                y1="370"
                x2="716"
                y2="370"
                stroke="url(#constellationGrad)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <defs>
                <linearGradient
                  id="constellationGrad"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
                  <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            {/* 3 Concentric Orbital Rings */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-dashed border-indigo-400/35",
                !prefersReducedMotion &&
                  "animate-[spin_45s_linear_infinite] will-change-transform"
              )}
            />
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute h-[472px] w-[472px] rounded-full border border-dashed border-cyan-400/25",
                !prefersReducedMotion &&
                  "animate-[spin_68s_linear_infinite_reverse] will-change-transform"
              )}
            />
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute h-[668px] w-[668px] rounded-full border border-dashed border-violet-400/20",
                !prefersReducedMotion &&
                  "animate-[spin_92s_linear_infinite] will-change-transform"
              )}
            />

            {/* Central Interactive Core Hub */}
            <div className="relative z-20 flex h-40 w-40 flex-col items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-4 text-center shadow-[0_0_70px_-10px_rgba(99,102,241,0.45)] transition-all duration-300">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-90 transition-all duration-300"
                style={{
                  background: `radial-gradient(circle, ${centerReadout.glow} 0%, transparent 72%)`,
                }}
              />
              <TechLogo id={centerReadout.logo} className="h-8 w-8" />
              <span className="mt-2 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-cyan-400">
                {centerReadout.badge}
              </span>
              <p className="mt-0.5 font-display text-xs font-bold leading-tight text-[var(--foreground)]">
                {centerReadout.title}
              </p>
              <p className="mt-1 line-clamp-2 text-[10px] leading-tight text-[var(--muted)]">
                {centerReadout.subtitle}
              </p>
            </div>

            {/* All 26 Orbiting Skill Orbs */}
            {galaxySkills.map((node) => {
              const radius =
                node.ring === 1 ? 140 : node.ring === 2 ? 236 : 334;
              const rad = (node.angleDeg * Math.PI) / 180;
              const x = Math.round(Math.cos(rad) * radius);
              const y = Math.round(Math.sin(rad) * radius);

              const matchesFilter =
                activeGroupId === "all" || node.groupId === activeGroupId;
              const isHovered = hoveredSkill?.name === node.name;

              return (
                <div
                  key={node.name}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0)`,
                  }}
                  className="absolute left-1/2 top-1/2 -ml-6 -mt-6"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredSkill(node)}
                    onFocus={() => setHoveredSkill(node)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className={cn(
                      "group/orb relative flex h-12 w-12 items-center justify-center rounded-full border bg-[var(--surface-elevated)] transition-[transform,opacity,border-color,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
                      matchesFilter
                        ? "border-[var(--border-strong)] opacity-100 hover:z-30 hover:scale-125 hover:border-cyan-400/70"
                        : "scale-90 border-[var(--border)] opacity-25 hover:opacity-80",
                      activeGroupId !== "all" &&
                        matchesFilter &&
                        "scale-110 border-cyan-400/60 shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -inset-2.5 -z-10 rounded-full transition-opacity duration-300",
                        isHovered || (activeGroupId !== "all" && matchesFilter)
                          ? "opacity-100"
                          : "opacity-65 group-hover/orb:opacity-100"
                      )}
                      style={{
                        background: `radial-gradient(circle, ${node.glow} 0%, transparent 72%)`,
                      }}
                    />
                    <TechLogo id={node.logo} className="h-5 w-5" />

                    <span
                      className={cn(
                        "pointer-events-none absolute top-[54px] w-[108px] text-center font-mono text-[10px] font-semibold leading-[1.15] tracking-tight transition-colors",
                        isHovered || (activeGroupId !== "all" && matchesFilter)
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted)] group-hover/orb:text-[var(--foreground)]"
                      )}
                    >
                      {node.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile View (< md): Classy Spotlight Readout Card + Tactile Bento Skill Grid */}
        <div className="mt-8 space-y-5 md:hidden">
          {/* Active Skill / Category Spotlight Banner */}
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 shadow-[0_18px_48px_-18px_rgba(99,102,241,0.42)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/75 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-80 transition-all duration-300"
              style={{
                background: `radial-gradient(circle, ${centerReadout.glow} 0%, transparent 72%)`,
              }}
            />

            <div className="relative z-10 flex items-center gap-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--background)]/80 shadow-inner">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-75"
                  style={{
                    background: `radial-gradient(circle, ${centerReadout.glow} 0%, transparent 72%)`,
                  }}
                />
                <TechLogo id={centerReadout.logo} className="relative h-7 w-7" />
              </div>

              <div className="min-w-0 flex-1">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400">
                  {centerReadout.badge}
                </span>
                <p className="mt-0.5 truncate font-display text-lg font-bold tracking-tight text-[var(--foreground)]">
                  {centerReadout.title}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                  {centerReadout.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* 3-Column Obsidian Micro-Tile Grid */}
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
            {galaxySkills
              .filter(
                (item) =>
                  activeGroupId === "all" || item.groupId === activeGroupId
              )
              .map((item) => {
                const isSelected = hoveredSkill?.name === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setHoveredSkill((prev) =>
                        prev?.name === item.name ? null : item
                      )
                    }
                    className={cn(
                      "group/tile relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border px-2 py-3.5 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
                      isSelected
                        ? "border-cyan-400/60 bg-indigo-500/12 shadow-[0_10px_28px_-10px_rgba(34,211,238,0.45)]"
                        : "border-[var(--border)] bg-[var(--surface)]/80 hover:border-indigo-400/40"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-3 h-14 w-14 rounded-full transition-opacity duration-200",
                        isSelected ? "opacity-95" : "opacity-55"
                      )}
                      style={{
                        background: `radial-gradient(circle, ${item.glow} 0%, transparent 72%)`,
                      }}
                    />

                    <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)]/75">
                      <TechLogo id={item.logo} className="h-5 w-5" />
                    </div>

                    <span
                      className={cn(
                        "relative z-10 mt-2 line-clamp-1 font-mono text-[10px] font-semibold tracking-tight transition-colors",
                        isSelected
                          ? "text-cyan-300"
                          : "text-[var(--foreground)]/90"
                      )}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}
