"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const LINE_SHAPE = 80;
const SQUARE_SHAPE = 1;

/** Geist Pixel text that morphs from its Line shape to Square as it scrolls into place. */
export function ScrollShape({ children, className }: { children: React.ReactNode; className?: string }) {
  const shapeRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: shapeRef, offset: ["start end", "start 55%"] });
  const shape = useTransform(scrollYProgress, [0, 1], [LINE_SHAPE, SQUARE_SHAPE]);
  const fontVariationSettings = useTransform(shape, (value) => `"ELSH" ${Math.round(value)}`);

  return (
    <motion.span
      ref={shapeRef}
      className={className}
      style={prefersReducedMotion ? undefined : { fontVariationSettings }}
    >
      {children}
    </motion.span>
  );
}
