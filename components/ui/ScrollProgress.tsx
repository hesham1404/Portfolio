"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * GPU-driven top viewport scroll progress bar using Framer Motion's useScroll.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = usePrefersReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.0005,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-indigo-500 via-violet-400 to-cyan-400 shadow-[0_0_16px_rgba(99,102,241,0.75)] will-change-transform"
        style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
      />
    </div>
  );
}
