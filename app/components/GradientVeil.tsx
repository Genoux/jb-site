"use client";

import { motion, type MotionStyle } from "framer-motion";

interface Props {
  /** CSS colour value for the opaque end of the gradient (top). */
  color?: string;
  /** Height of the veil. Defaults to 6rem. */
  height?: string;
  /** Additional classes — use to set z-index per context. */
  className?: string;
  /** Framer Motion style overrides, e.g. animated opacity. */
  motionStyle?: MotionStyle;
}

/**
 * Absolutely-positioned top-to-transparent gradient overlay.
 * Makes sticky / fixed elements legible over scrolling content below.
 * Accepts a motionStyle prop so the Nav can animate opacity on scroll.
 */
export default function GradientVeil({
  color = "#080808",
  height = "6rem",
  className = "",
  motionStyle,
}: Props) {
  return (
    <motion.div
      aria-hidden
      style={{
        background: `linear-gradient(to bottom, ${color}, transparent)`,
        height,
        ...motionStyle,
      }}
      className={`absolute inset-x-0 top-0 pointer-events-none ${className}`}
    />
  );
}
