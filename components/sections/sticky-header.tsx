"use client";

import { useSyncExternalStore } from "react";

const subscribeToScroll = (onScroll: () => void) => {
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
};

const getIsScrolled = () => window.scrollY > 4;

/**
 * Sits outside the grid frame with its own border. At the top it merges into the hero; once the page
 * scrolls, the bottom line fades in and the corners square off, since a rounded corner pinned to the
 * viewport edge lets the frame's side rule show through the curve. The fill stays 90% opaque because
 * backdrop-filter does not render in every browser (headless Zen/Firefox here); the blur is a bonus.
 */
export function StickyHeader({ children }: { children: React.ReactNode }) {
  const isScrolled = useSyncExternalStore(subscribeToScroll, getIsScrolled, () => false);

  return (
    <header
      data-scrolled={isScrolled || undefined}
      className="sticky top-0 z-30 overflow-hidden rounded-t-[4px] border border-line border-b-transparent bg-cell transition-[background-color,border-color,border-radius] duration-300 ease-out-soft data-scrolled:rounded-none data-scrolled:border-b-line data-scrolled:bg-cell/90 data-scrolled:backdrop-blur-xl"
    >
      {children}
    </header>
  );
}
