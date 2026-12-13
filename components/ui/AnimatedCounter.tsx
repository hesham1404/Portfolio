"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

/**
 * Counts up smoothly when entering the viewport, respecting reduced motion.
 */
export function AnimatedCounter({
  value,
  suffix = "",
  durationMs = 1200,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;

        const start = performance.now();
        const step = (now: number): void => {
          const elapsed = now - start;
          const t = Math.min(1, elapsed / durationMs);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - t, 3);
          setDisplayValue(Math.round(eased * value));
          if (t < 1) {
            window.requestAnimationFrame(step);
          }
        };

        window.requestAnimationFrame(step);
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [durationMs, prefersReducedMotion, value]);

  const renderedValue = prefersReducedMotion ? value : displayValue;

  return (
    <span ref={ref} className="tabular-nums">
      {renderedValue}
      {suffix}
    </span>
  );
}
