"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useHasFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

/**
 * Scroll-friendly luxury glass card: avoids heavy backdrop-filter blur on
 * scrolling sections and drives spotlight/tilt purely via GPU motion values.
 */
export function SpotlightCard({
  children,
  className,
  enableTilt = true,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotOpacity = useMotionValue(0);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const hasFinePointer = useHasFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const allowMotion = hasFinePointer && !reducedMotion;

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(99, 102, 241, 0.14), rgba(34, 211, 238, 0.06) 44%, transparent 74%)`;

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>): void => {
    if (!allowMotion || !cardRef.current) return;
    pointerPosRef.current = { x: event.clientX, y: event.clientY };
    if (rafRef.current) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const pos = pointerPosRef.current;
      const node = cardRef.current;
      if (!pos || !node) return;

      const rect = node.getBoundingClientRect();
      const x = pos.x - rect.left;
      const y = pos.y - rect.top;

      mouseX.set(x);
      mouseY.set(y);
      spotOpacity.set(1);

      if (enableTilt) {
        rotateXRaw.set(((y - rect.height / 2) / rect.height) * -4);
        rotateYRaw.set(((x - rect.width / 2) / rect.width) * 4);
      }
    });
  };

  const handleMouseLeave = (): void => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    pointerPosRef.current = null;
    spotOpacity.set(0);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        allowMotion && enableTilt
          ? {
              transformPerspective: 1100,
              rotateX,
              rotateY,
            }
          : undefined
      }
      className={cn(
        "luxury-card group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200",
        "hover:border-indigo-400/40",
        className
      )}
    >
      {/* Subtle inner top specular rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Radial cursor spotlight */}
      {allowMotion ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-200"
          style={{
            opacity: spotOpacity,
            background: spotlightBg,
          }}
        />
      ) : null}

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
