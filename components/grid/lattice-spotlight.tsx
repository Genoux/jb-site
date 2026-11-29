"use client";

import { useEffect } from "react";

const LATTICE_SELECTOR = ".texture-lattice";

/**
 * One document-level listener for every lattice cell: it writes the pointer position into
 * --spot-x/--spot-y on the cell under the pointer, which the CSS uses to place the spotlight.
 */
export function LatticeSpotlight() {
  useEffect(() => {
    let litCell: HTMLElement | null = null;
    let frame = 0;

    const release = () => {
      litCell?.removeAttribute("data-spotlit");
      litCell = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cell = (event.target as Element | null)?.closest<HTMLElement>(LATTICE_SELECTOR) ?? null;
        if (cell !== litCell) release();
        if (!cell) return;

        const bounds = cell.getBoundingClientRect();
        cell.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
        cell.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
        cell.setAttribute("data-spotlit", "");
        litCell = cell;
      });
    };

    const pointerQuery = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    if (!pointerQuery.matches) return;

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", release);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", release);
    };
  }, []);

  return null;
}
