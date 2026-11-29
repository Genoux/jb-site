"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  distance?: number;
};

// Tied to scroll position rather than fired once, so scrolling back up plays it in reverse.
export function ScrollReveal({ children, className, distance = 48 }: ScrollRevealProps) {
  const revealRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: revealRef, offset: ["start end", "start 65%"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [distance, 0]);

  return (
    <motion.div ref={revealRef} className={className} style={prefersReducedMotion ? undefined : { opacity, y }}>
      {children}
    </motion.div>
  );
}
