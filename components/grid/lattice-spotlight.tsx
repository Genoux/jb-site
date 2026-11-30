"use client";

import { useEffect } from "react";

const LATTICE_SELECTOR = ".texture-lattice";

/**
 * One document-level listener for every lattice cell: it writes the pointer or finger position into
 * --spot-x/--spot-y on the cell under it, which the CSS uses to place the spotlight.
 * Touch uses touch events, not pointer events, because the browser cancels pointer events once a
 * finger starts scrolling. The touchstart listener also makes iOS Safari apply :active, which the
 * touch hover variant in globals.css relies on.
 */
export function LatticeSpotlight() {
  useEffect(() => {
    let litCell: HTMLElement | null = null;
    let frame = 0;

    const release = () => {
      cancelAnimationFrame(frame);
      litCell?.removeAttribute("data-spotlit");
      litCell = null;
    };

    const illuminate = (clientX: number, clientY: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const cell = document.elementFromPoint(clientX, clientY)?.closest<HTMLElement>(LATTICE_SELECTOR) ?? null;
        if (cell !== litCell) release();
        if (!cell) return;

        const bounds = cell.getBoundingClientRect();
        cell.style.setProperty("--spot-x", `${clientX - bounds.left}px`);
        cell.style.setProperty("--spot-y", `${clientY - bounds.top}px`);
        cell.setAttribute("data-spotlit", "");
        litCell = cell;
      });
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") illuminate(event.clientX, event.clientY);
    };
    const handleTouch = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (touch) illuminate(touch.clientX, touch.clientY);
    };

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const listeners: [string, EventListener][] = isReducedMotion
      ? [["touchstart", () => {}]]
      : [
          ["pointermove", handlePointerMove as EventListener],
          ["pointerleave", release],
          ["touchstart", handleTouch as EventListener],
          ["touchmove", handleTouch as EventListener],
          ["touchend", release],
          ["touchcancel", release],
        ];

    listeners.forEach(([type, listener]) => document.addEventListener(type, listener, { passive: true }));
    return () => {
      release();
      listeners.forEach(([type, listener]) => document.removeEventListener(type, listener));
    };
  }, []);

  return null;
}
