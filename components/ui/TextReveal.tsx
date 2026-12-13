"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * Lightweight GPU-composited heading reveal animation.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  as = "h2",
}: TextRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const Component = as;

  if (prefersReducedMotion) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="will-change-transform"
      >
        <Component className={cn(className)}>{text}</Component>
      </motion.div>
    </div>
  );
}
