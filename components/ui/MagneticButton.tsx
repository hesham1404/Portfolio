"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useHasFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  cursorText?: string;
}

/**
 * Zero-rerender magnetic hover wrapper driven by Framer Motion springs.
 */
export function MagneticButton({
  children,
  className,
  strength = 0.24,
  cursorText,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22, mass: 0.3 });

  const hasFinePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = hasFinePointer && !reducedMotion;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>): void => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    rawY.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = (): void => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enabled ? { x, y } : undefined}
      data-cursor="magnetic"
      data-cursor-label={cursorText}
      className={cn("inline-block will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
