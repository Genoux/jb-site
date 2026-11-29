"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Maps the last stretch of scroll, the distance over which the page uncovers the footer, onto the
 * footer's own rise into place. The range is measured from the document, since the sticky footer
 * itself never moves in the viewport.
 */
export function FooterReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const revealRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [revealRange, setRevealRange] = useState<[number, number]>([0, 1]);
  const { scrollY } = useScroll();

  useEffect(() => {
    const measure = () => {
      const footerHeight = revealRef.current?.offsetHeight ?? 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setRevealRange([Math.max(maxScroll - footerHeight, 0), Math.max(maxScroll, 1)]);
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);
    return () => resizeObserver.disconnect();
  }, []);

  const y = useTransform(scrollY, revealRange, ["-35%", "0%"]);
  const opacity = useTransform(scrollY, revealRange, [0.2, 1]);

  return (
    <motion.div ref={revealRef} className={className} style={prefersReducedMotion ? undefined : { y, opacity }}>
      {children}
    </motion.div>
  );
}
