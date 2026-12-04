"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Maps the last stretch of scroll, the distance over which the page uncovers the footer, onto the
 * footer's own rise into place. The range is measured from the document, since the sticky footer
 * itself never moves in the viewport. Whether the footer is sticky is read from its computed style,
 * so the CSS breakpoint stays the single source of truth.
 * While the page still covers the sticky footer it holds the frame's line reveal (data-reveal-hold, read by
 * GridReveal): the footer counts as on screen from the start, so it would otherwise build unseen. Held until
 * measured, so it cannot start before the first measure lands.
 */
export function FooterReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const revealRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [revealRange, setRevealRange] = useState<[number, number]>([0, 1]);
  const [isSticky, setIsSticky] = useState(false);
  const [isCovered, setIsCovered] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (offset) => setIsCovered(isSticky && offset < revealRange[0]));

  useEffect(() => {
    const measure = () => {
      const revealElement = revealRef.current;
      if (!revealElement?.parentElement) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const uncoverStart = Math.max(maxScroll - revealElement.offsetHeight, 0);
      const isStickyNow = getComputedStyle(revealElement.parentElement).position === "sticky";
      setIsSticky(isStickyNow);
      setRevealRange([uncoverStart, Math.max(maxScroll, 1)]);
      setIsCovered(isStickyNow && window.scrollY < uncoverStart);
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
    <motion.div ref={revealRef} className={className} style={{ y, opacity }} data-reveal-hold={isCovered}>
      {children}
    </motion.div>
  ) : (
    <div ref={revealRef} className={className} data-reveal-hold={isCovered}>
      {children}
    </div>
  );
}
