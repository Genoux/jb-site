"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Maps the last stretch of scroll, the distance over which the page uncovers the footer, onto the
 * footer's own rise into place. The range is measured from the document, since the sticky footer
 * itself never moves in the viewport. Whether the footer is sticky is read from its computed style,
 * so the CSS breakpoint stays the single source of truth.
 */
export function FooterReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const revealRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [revealRange, setRevealRange] = useState<[number, number]>([0, 1]);
  const [isSticky, setIsSticky] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    const measure = () => {
      const revealElement = revealRef.current;
      if (!revealElement?.parentElement) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setIsSticky(getComputedStyle(revealElement.parentElement).position === "sticky");
      setRevealRange([Math.max(maxScroll - revealElement.offsetHeight, 0), Math.max(maxScroll, 1)]);
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const y = useTransform(scrollY, revealRange, ["-35%", "0%"]);
  const opacity = useTransform(scrollY, revealRange, [0.2, 1]);
  const isAnimated = isSticky && !prefersReducedMotion;

  // Swapping the element, not just dropping `style`, because motion leaves the last applied
  // transform and opacity on the node, which kept the footer faded after a resize.
  return isAnimated ? (
    <motion.div ref={revealRef} className={className} style={{ y, opacity }}>
      {children}
    </motion.div>
  ) : (
    <div ref={revealRef} className={className}>
      {children}
    </div>
  );
}
