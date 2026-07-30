"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Fade-and-lift on first scroll into view.
 *
 * This is the only entrance animation on the site, and it exists because a
 * page built entirely of hairline panels benefits from arriving in order
 * rather than all at once. Anything more would fight the "instrument" idea.
 *
 * `useReducedMotion` is checked here as well as in CSS: the CSS rule kills the
 * transition, this skips the transform entirely so nothing renders offset for
 * a frame.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  /** Seconds. Stagger siblings with index * 0.06 or so. */
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-64px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
