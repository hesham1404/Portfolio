"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import {
  projectFilters,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { TechLogo, type TechLogoId } from "@/components/ui/TechLogos";
import { TextReveal } from "@/components/ui/TextReveal";

const projectTechLogoMap: Record<string, TechLogoId> = {
  "Next.js": "nextjs",
  React: "react",
  "React.js": "react",
  TypeScript: "typescript",
  PostgreSQL: "postgresql",
  Prisma: "prisma",
  "Prisma ORM": "prisma",
  Ethereum: "ethereum",
  Solidity: "smart-contracts",
  Cloudinary: "cloudinary",
};

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter(
          (project) =>
            project.category === activeFilter ||
            project.tags.includes(activeFilter)
        );

  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[520px] w-[780px] -translate-x-1/2 rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.12) 0%, rgba(34,211,238,0.05) 45%, transparent 72%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Category Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-400">
              04 — Projects
            </p>
            <TextReveal
              text="Things I've Built"
              className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--foreground)] sm:text-5xl"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="luxury-card inline-flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1.5"
          >
            {projectFilters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    active
                      ? "text-white"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 shadow-[0_4px_18px_-2px_rgba(99,102,241,0.5)]"
                    />
                  ) : null}
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Obsidian Square Bento Showcase Cards */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeFilter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-12 grid max-w-[980px] grid-cols-1 gap-6 md:grid-cols-2"
          >
            {filteredProjects.map((project, index) => {
              const visibleStack = project.techStack.slice(0, 5);
              const extraCount = project.techStack.length - visibleStack.length;

              return (
                <motion.article
                  key={project.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <SpotlightCard
                    enableTilt
                    className="group/card relative flex h-full flex-col overflow-hidden rounded-3xl p-6 lg:aspect-square"
                  >
                    {/* Subtle architectural corner mesh */}
                    <div
                      aria-hidden="true"
                      className="hero-grid pointer-events-none absolute right-0 top-0 h-44 w-44 opacity-60 transition-opacity duration-500 group-hover/card:opacity-100"
                    />

                    {/* Expanding top accent beam on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-6 top-0 h-[2px] w-14 rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-500 transition-all duration-500 ease-out group-hover/card:left-0 group-hover/card:w-full"
                    />

                    <div className="relative z-10 flex h-full flex-col pt-3">
                      {/* Title + Concise Tagline */}
                      <div>
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[var(--foreground)] transition-colors duration-200 group-hover/card:text-cyan-300 sm:text-[22px]">
                            {project.title}
                          </h3>
                          {project.liveLabel ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 transition hover:border-emerald-400/60"
                            >
                              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                              {project.liveLabel}
                            </a>
                          ) : null}
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--muted)] sm:text-[13px]">
                          {project.tagline}
                        </p>
                      </div>

                      {/* Balanced Key Highlights (3 concise items) */}
                      <ul className="mt-5 space-y-2.5 border-l border-indigo-500/30 pl-3.5">
                        {project.highlights.slice(0, 3).map((point) => (
                          <li
                            key={point}
                            className="relative text-[11.5px] leading-snug text-[var(--foreground)]/85 sm:text-xs"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -left-[18px] top-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400"
                            />
                            <span className="line-clamp-2">{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack + Action Dock anchored cleanly at bottom */}
                      <div className="mt-auto pt-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {visibleStack.map((tech) => {
                            const logoId = projectTechLogoMap[tech];
                            return (
                              <span
                                key={tech}
                                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--background)]/75 px-2 py-0.5 font-mono text-[10.5px] text-[var(--foreground)]/90 transition-colors hover:border-cyan-400/40"
                              >
                                {logoId ? (
                                  <TechLogo
                                    id={logoId}
                                    className="h-3 w-3 shrink-0"
                                  />
                                ) : null}
                                {tech}
                              </span>
                            );
                          })}
                          {extraCount > 0 ? (
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="rounded-lg border border-[var(--border)] bg-[var(--background)]/55 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cyan-400 transition hover:border-cyan-400/45"
                            >
                              +{extraCount}
                            </button>
                          ) : null}
                        </div>

                        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
                          <div className="flex items-center gap-2">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--background)]/80 px-3 py-1.5 text-[11px] font-semibold text-[var(--foreground)] transition hover:border-indigo-400/55 hover:text-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                            >
                              <GitHubIcon className="h-3 w-3" />
                              Code
                            </a>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                            >
                              Live Demo
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-cyan-400 transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                          >
                            Architecture
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#02040a]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="luxury-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--background)] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition hover:border-indigo-400/50"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-400">
                {selectedProject.category} · {selectedProject.year}
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 pr-10 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]"
              >
                {selectedProject.title}
              </h3>

              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border)]">
                <Image
                  src={selectedProject.thumbnail}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {selectedProject.description}
              </p>

              <h4 className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-400">
                Engineering Highlights
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--foreground)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--foreground)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-xs font-semibold text-[var(--foreground)] transition hover:border-indigo-400/50"
                >
                  <GitHubIcon className="h-4 w-4" />
                  Source Repository
                </a>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white"
                >
                  Open Live Build
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
