"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useHasFinePointer, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

/**
 * Zero-rerender GPU-accelerated cursor for fine pointers.
 * Only updates React state when hover target or label actually changes.
 */
export function CustomCursor() {
  const hasFinePointer = useHasFinePointer();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 460, damping: 32, mass: 0.35 });
  const ringY = useSpring(cursorY, { stiffness: 460, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!hasFinePointer || prefersReducedMotion) return;

    let isVisible = false;
    let isHovered = false;
    let currentLabel: string | null = null;
    let rafId = 0;
    let pendingEvent: MouseEvent | null = null;

    const processMove = (): void => {
      rafId = 0;
      const event = pendingEvent;
      if (!event) return;
      pendingEvent = null;

      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }

      const target = event.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>(
        "a, button, [role='button'], [data-cursor='magnetic'], [data-cursor-label]"
      );

      const nextHovered = Boolean(interactive);
      const nextLabel = interactive?.getAttribute("data-cursor-label") ?? null;

      if (nextHovered !== isHovered) {
        isHovered = nextHovered;
        setHovered(nextHovered);
      }
      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        setLabel(nextLabel);
      }
    };

    const handleMove = (event: MouseEvent): void => {
      pendingEvent = event;
      if (!rafId) {
        rafId = window.requestAnimationFrame(processMove);
      }
    };

    const handleLeave = (): void => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      pendingEvent = null;
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [cursorX, cursorY, hasFinePointer, prefersReducedMotion]);

  if (!hasFinePointer || prefersReducedMotion || !visible) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: label ? 88 : hovered ? 44 : 28,
          height: label ? 32 : hovered ? 44 : 28,
          borderColor: hovered
            ? "rgba(99, 102, 241, 0.78)"
            : "rgba(148, 163, 184, 0.32)",
          backgroundColor: label
            ? "rgba(99, 102, 241, 0.92)"
            : hovered
              ? "rgba(99, 102, 241, 0.1)"
              : "rgba(99, 102, 241, 0)",
        }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border will-change-transform"
      >
        {label ? (
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
            {label}
          </span>
        ) : null}
      </motion.div>

      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: label ? 0 : hovered ? 0.55 : 1,
          opacity: label ? 0 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.85)] will-change-transform"
      />
    </div>
  );
}
