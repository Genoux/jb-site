"use client";

import { useEffect, useRef } from "react";
import { BORDER_HANDOFF_MS, createStroke, drawPen } from "@/components/grid/trace";

// The bar is far wider than tall: at one speed all round its verticals would land in a few frames and read as
// popping in, so runs across and drops down are timed separately.
const ACROSS_MS = 1100;
const DROP_MS = 380;
const TRACE_MS = ACROSS_MS + DROP_MS;
const FILL_MS = 220;
const ITEM_FADE_MS = 500;
const WIPE_MS = 1000;
const EASE_OUT_SOFT = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const WIPE_CLASS = "reveal-wipe";
type Outline = { width: number; height: number; topRadius: number; bottomRadius: number };
type Segment = { definition: string; delay: number; duration: number };

/**
 * The bar's border from its top-left corner: the top runs across while the left side drops, then the bottom
 * runs across while the right side drops, and the two meet at the bottom-right corner.
 * Coordinates sit on the 1px border's centre, so each arc's radius is half a pixel inside the CSS radius.
 */
const outlineSegments = ({ width, height, topRadius, bottomRadius }: Outline): Segment[] => {
  const [left, top, right, bottom] = [0.5, 0.5, width - 0.5, height - 0.5];
  const topArc = Math.max(topRadius - 0.5, 0);
  const bottomArc = Math.max(bottomRadius - 0.5, 0);
  return [
    {
      definition: `M ${left} ${top + topArc} A ${topArc} ${topArc} 0 0 1 ${left + topArc} ${top} H ${right - topArc} A ${topArc} ${topArc} 0 0 1 ${right} ${top + topArc}`,
      delay: 0,
      duration: ACROSS_MS,
    },
    { definition: `M ${left} ${top + topArc} V ${bottom - bottomArc}`, delay: 0, duration: DROP_MS },
    {
      definition: `M ${left} ${bottom - bottomArc} A ${bottomArc} ${bottomArc} 0 0 0 ${left + bottomArc} ${bottom} H ${right - bottomArc} A ${bottomArc} ${bottomArc} 0 0 0 ${right} ${bottom - bottomArc}`,
      delay: DROP_MS,
      duration: ACROSS_MS,
    },
    { definition: `M ${right} ${top + topArc} V ${bottom - bottomArc}`, delay: ACROSS_MS, duration: DROP_MS },
  ];
};

const createPath = (layer: SVGSVGElement, definition: string) => {
  const path = createStroke("path");
  path.setAttribute("d", definition);
  path.setAttribute("fill", "none");
  layer.append(path);
  return path;
};

/**
 * Traces the nav on load: the outline, and each divider dropping as the top line passes it. The fill comes in
 * at once, so the page's own lines never show through the bar, and each item fades in as the top line reaches
 * it; a solid item (.reveal-wipe) instead starts filling across its width.
 * Once the strokes close the bar is marked data-revealed and its own borders take over (globals.css, under
 * html[data-motion]), so later layout animations never have to keep the strokes in step.
 * The strokes sit beside the nav, laid over its border box: inside it they would start within the border and
 * its overflow-hidden would clip the bottom edge away.
 * onBuilt fires once every stroke and fade has landed (straight away without the reveal), so the bar can hold
 * its full shape for the trace and only then compact.
 */
export function NavReveal({ navRef, onBuilt }: { navRef: React.RefObject<HTMLElement | null>; onBuilt: () => void }) {
  const layerRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const nav = navRef.current;
    if (!layer || !nav) return;
    if (!document.documentElement.hasAttribute("data-motion")) return onBuilt();

    const navBox = nav.getBoundingClientRect();
    const navStyle = getComputedStyle(nav);
    const outline: Outline = {
      width: nav.offsetWidth,
      height: nav.offsetHeight,
      topRadius: parseFloat(navStyle.borderTopLeftRadius),
      bottomRadius: parseFloat(navStyle.borderBottomLeftRadius),
    };
    const reachedAt = (position: number) => (ACROSS_MS * position) / outline.width;
    Object.assign(layer.style, {
      left: `${nav.offsetLeft}px`,
      top: `${nav.offsetTop}px`,
      width: `${outline.width}px`,
      height: `${outline.height}px`,
    });
    const dividerPositions = [...nav.querySelectorAll<HTMLElement>("*")]
      .filter((element) => element.getClientRects().length > 0 && getComputedStyle(element).borderLeftWidth !== "0px")
      .map((element) => Math.round(element.getBoundingClientRect().left - navBox.left) + 0.5);

    outlineSegments(outline).forEach(({ definition, delay, duration }) =>
      drawPen([createPath(layer, definition)], delay, duration),
    );
    dividerPositions.forEach((position) =>
      drawPen([createPath(layer, `M ${position} 0.5 V ${outline.height - 0.5}`)], reachedAt(position), DROP_MS),
    );

    nav.setAttribute("data-tracing", "");
    // offset: 0 makes each keyframe the start, animating to the element's own value; a lone keyframe would be
    // the end instead and fade the bar out.
    const fades = [
      nav.animate([{ backgroundColor: "transparent", offset: 0 }], {
        duration: FILL_MS,
        easing: "ease-out",
        fill: "backwards",
      }),
      ...[...nav.children].map((item) => {
        const itemBox = item.getBoundingClientRect();
        const delay = reachedAt(itemBox.left - navBox.left);
        return item.classList.contains(WIPE_CLASS)
          ? item.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
              duration: WIPE_MS,
              delay,
              easing: EASE_OUT_SOFT,
              fill: "backwards",
            })
          : item.animate([{ opacity: 0, offset: 0 }], {
              duration: ITEM_FADE_MS,
              delay,
              easing: "ease-out",
              fill: "backwards",
            });
      }),
    ];

    const revealTimer = window.setTimeout(() => {
      nav.removeAttribute("data-tracing");
      nav.setAttribute("data-revealed", "");
    }, TRACE_MS);
    const handoffTimer = window.setTimeout(() => layer.replaceChildren(), TRACE_MS + BORDER_HANDOFF_MS);
    const builtAt = Math.max(
      TRACE_MS + BORDER_HANDOFF_MS,
      ...fades.map((fade) => Number(fade.effect?.getComputedTiming().endTime ?? 0)),
    );
    const builtTimer = window.setTimeout(onBuilt, builtAt);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(handoffTimer);
      window.clearTimeout(builtTimer);
      fades.forEach((fade) => fade.cancel());
      nav.removeAttribute("data-tracing");
      layer.replaceChildren();
    };
  }, [navRef, onBuilt]);

  return <svg ref={layerRef} aria-hidden="true" className="grid-lines" data-layer="nav" />;
}
