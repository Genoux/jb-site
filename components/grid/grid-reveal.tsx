"use client";

import { useEffect, useRef } from "react";
import { armOutline, createStroke, DRAW_MS, drawPen } from "./trace";

const STAGGER_MS = 90;
const MAX_STAGGER_MS = 540;
const CELL_SELECTOR = ".reveal-cell:not(dialog *)";
const OUTLINE_SELECTOR = ".reveal-outline";
const TRACE_LAYER_SELECTOR = ".grid-lines, .outline-lines";
// An ancestor marked data-reveal-hold="true" keeps the frame unbuilt while it is on screen but covered.
const HOLD_ATTRIBUTE = "data-reveal-hold";
const OBSERVER_OPTIONS: IntersectionObserverInit = { rootMargin: "0px 0px -6% 0px" };

type Layer = "rules" | "edge";
type Segment = { x1: number; y1: number; x2: number; y2: number; layer: Layer };
type Drawing = { pens: SVGLineElement[][] };

const byPosition = (first: IntersectionObserverEntry, second: IntersectionObserverEntry) =>
  first.boundingClientRect.top - second.boundingClientRect.top ||
  first.boundingClientRect.left - second.boundingClientRect.left;

const toPixelCenter = (value: number) => Math.round(value - 0.5) + 0.5;
const clampToFrame = (value: number, max: number) => Math.min(Math.max(value, 0.5), max);

/**
 * A cell's outline as two pens that start at its top-left corner and meet at its bottom-right: top then right,
 * left then bottom. Every cell traces the same way, so an edge two cells share is drawn in the same direction
 * by both. The positions are the 1px gaps around the cell; an edge on the frame's boundary is clamped onto it.
 */
const measurePens = (cellBox: DOMRect, frameBox: DOMRect): Segment[][] => {
  const maxX = Math.round(frameBox.width) - 0.5;
  const maxY = Math.round(frameBox.height) - 0.5;
  const left = clampToFrame(toPixelCenter(cellBox.left - frameBox.left - 0.5), maxX);
  const right = clampToFrame(toPixelCenter(cellBox.right - frameBox.left + 0.5), maxX);
  const top = clampToFrame(toPixelCenter(cellBox.top - frameBox.top - 0.5), maxY);
  const bottom = clampToFrame(toPixelCenter(cellBox.bottom - frameBox.top + 0.5), maxY);
  const layerAt = (position: number, max: number): Layer => (position === 0.5 || position === max ? "edge" : "rules");
  const horizontal = (y: number): Segment => ({ x1: left - 0.5, y1: y, x2: right + 0.5, y2: y, layer: layerAt(y, maxY) });
  const vertical = (x: number): Segment => ({ x1: x, y1: top - 0.5, x2: x, y2: bottom + 0.5, layer: layerAt(x, maxX) });
  return [
    [horizontal(top), vertical(right)],
    [vertical(left), horizontal(bottom)],
  ];
};

/**
 * Builds the frame on load and on scroll: each cell traces its outline once it enters the viewport; once the
 * outline closes the cell is marked data-revealed and its content fades in inside the finished lines
 * (globals.css, under html[data-motion]). Cells entering together cascade from the top-left.
 * The strokes are the frame's rules while the reveal is armed: the rules layer sits under the cells and shows
 * through the page-coloured gaps; the edge layer sits over everything, like the frame's border it stands in for.
 */
export function GridReveal() {
  const rulesRef = useRef<SVGSVGElement>(null);
  const edgeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const rulesLayer = rulesRef.current;
    const edgeLayer = edgeRef.current;
    const frame = rulesLayer?.parentElement;
    if (!rulesLayer || !edgeLayer || !frame || !document.documentElement.hasAttribute("data-motion")) return;

    const layers: Record<Layer, SVGSVGElement> = { rules: rulesLayer, edge: edgeLayer };
    const drawings = new Map<HTMLElement, Drawing>();
    const waitingCells = new Set<HTMLElement>();
    const holder = frame.closest(`[${HOLD_ATTRIBUTE}]`);
    const isHeld = () => holder?.getAttribute(HOLD_ATTRIBUTE) === "true";
    const revealTimers = new Set<number>();
    let layoutRequest = 0;

    const place = (cell: HTMLElement, drawing: Drawing) => {
      const cellBox = cell.getBoundingClientRect();
      const isHidden = cellBox.width === 0 && cellBox.height === 0;
      const pens = measurePens(cellBox, frame.getBoundingClientRect());
      drawing.pens.forEach((pen, penIndex) =>
        pen.forEach((line, segmentIndex) => {
          const { layer, ...points } = pens[penIndex][segmentIndex];
          Object.entries(points).forEach(([name, value]) => line.setAttribute(name, String(value)));
          line.setAttribute("visibility", isHidden ? "hidden" : "visible");
          if (line.parentNode !== layers[layer]) layers[layer].append(line);
        }),
      );
    };

    const layout = () =>
      drawings.forEach((drawing, cell) => {
        if (cell.isConnected) return place(cell, drawing);
        drawing.pens.flat().forEach((line) => line.remove());
        drawings.delete(cell);
      });

    const scheduleLayout = () => {
      cancelAnimationFrame(layoutRequest);
      layoutRequest = requestAnimationFrame(layout);
    };

    // Bordered pieces inside a cell (buttons, chips, list rules) trace their own border once the cell is in,
    // each as it comes into view.
    const outlineTraces = new Map<Element, (delay: number) => void>();
    const outlineObserver = new IntersectionObserver(
      (entries) =>
        entries
          .filter((entry) => entry.isIntersecting)
          .sort(byPosition)
          .forEach((entry, index) => {
            outlineObserver.unobserve(entry.target);
            outlineTraces.get(entry.target)?.(Math.min(index * STAGGER_MS, MAX_STAGGER_MS));
            outlineTraces.delete(entry.target);
          }),
      OBSERVER_OPTIONS,
    );

    // Once a cell's content changes (a list filtered, say) its build is over: pieces still waiting to trace show
    // finished, or the change itself would read as a reload.
    const settleOutlines = (cell: Element) =>
      outlineTraces.forEach((_, outline) => {
        if (outline.closest(CELL_SELECTOR) !== cell) return;
        outlineObserver.unobserve(outline);
        outlineTraces.delete(outline);
        outline.removeAttribute("data-tracing");
      });

    const armOutlines = (cell: HTMLElement) =>
      cell.querySelectorAll<HTMLElement>(OUTLINE_SELECTOR).forEach((outline) => {
        if (outline.closest(CELL_SELECTOR) !== cell) return;
        outlineTraces.set(outline, armOutline(outline));
        outlineObserver.observe(outline);
      });

    const draw = (cell: HTMLElement, delay: number) => {
      const drawing = drawings.get(cell);
      // An observer entry can still arrive after its frame has unmounted; its strokes would not be rendered.
      if (!drawing || !frame.isConnected) return;
      place(cell, drawing);
      drawing.pens.forEach((pen) => drawPen(pen, delay));
      const revealTimer = window.setTimeout(() => {
        revealTimers.delete(revealTimer);
        cell.setAttribute("data-revealed", "");
        armOutlines(cell);
      }, delay + DRAW_MS);
      revealTimers.add(revealTimer);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (isHeld()) return;
        entries
          .filter((entry) => entry.isIntersecting)
          .sort(byPosition)
          .forEach((entry, index) => {
            const cell = entry.target as HTMLElement;
            intersectionObserver.unobserve(cell);
            waitingCells.delete(cell);
            draw(cell, Math.min(index * STAGGER_MS, MAX_STAGGER_MS));
          });
      },
      OBSERVER_OPTIONS,
    );
    // Observing again makes the observer report the cells already in view, which it never repeats on its own.
    const holdObserver = new MutationObserver(() => {
      if (isHeld()) return;
      waitingCells.forEach((cell) => {
        intersectionObserver.unobserve(cell);
        intersectionObserver.observe(cell);
      });
    });
    const resizeObserver = new ResizeObserver(scheduleLayout);

    const register = (cell: HTMLElement) => {
      if (drawings.has(cell)) return;
      const drawing = { pens: [0, 1].map(() => [createStroke("line"), createStroke("line")]) };
      drawings.set(cell, drawing);
      place(cell, drawing);
      resizeObserver.observe(cell);
      if (cell.hasAttribute("data-revealed")) {
        drawing.pens.flat().forEach((line) => line.setAttribute("stroke-dashoffset", "0"));
      } else {
        waitingCells.add(cell);
        intersectionObserver.observe(cell);
      }
    };

    const registerWithin = (root: Element) =>
      [root, ...root.querySelectorAll(CELL_SELECTOR)]
        .filter((element): element is HTMLElement => element instanceof HTMLElement && element.matches(CELL_SELECTOR))
        .forEach(register);

    // The reveal's own strokes going in and out are not page changes.
    const isTraceStroke = (node: Node) => node instanceof Element && !!node.closest(TRACE_LAYER_SELECTOR);
    const mutationObserver = new MutationObserver((records) => {
      const pageRecords = records.filter(
        (record) =>
          !isTraceStroke(record.target) &&
          ![...record.addedNodes, ...record.removedNodes].every(isTraceStroke),
      );
      if (pageRecords.length === 0) return;
      pageRecords.forEach((record) => {
        const cell = (record.target as Element).closest?.(CELL_SELECTOR);
        if (cell?.hasAttribute("data-revealed")) settleOutlines(cell);
      });
      pageRecords.forEach((record) => record.addedNodes.forEach((node) => node instanceof Element && registerWithin(node)));
      scheduleLayout();
    });

    registerWithin(frame);
    resizeObserver.observe(frame);
    mutationObserver.observe(frame, { childList: true, subtree: true });
    if (holder) holdObserver.observe(holder, { attributeFilter: [HOLD_ATTRIBUTE] });

    return () => {
      cancelAnimationFrame(layoutRequest);
      revealTimers.forEach((revealTimer) => window.clearTimeout(revealTimer));
      mutationObserver.disconnect();
      holdObserver.disconnect();
      intersectionObserver.disconnect();
      outlineObserver.disconnect();
      outlineTraces.forEach((_, outline) => outline.removeAttribute("data-tracing"));
      resizeObserver.disconnect();
      drawings.forEach((drawing) => drawing.pens.flat().forEach((line) => line.remove()));
    };
  }, []);

  return (
    <>
      <svg ref={rulesRef} aria-hidden="true" className="grid-lines" data-layer="rules" />
      <svg ref={edgeRef} aria-hidden="true" className="grid-lines" data-layer="edge" />
    </>
  );
}
