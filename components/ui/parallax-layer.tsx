"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/** Drifts slower than the page and zooms slightly while its section scrolls out of view. */
export function ParallaxLayer({ children, className }: { children: React.ReactNode; className?: string }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: layerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <motion.div
      ref={layerRef}
      className={cn("absolute inset-0", className)}
      style={prefersReducedMotion ? undefined : { y, scale }}
    >
      {children}
    </motion.div>
  );
}
