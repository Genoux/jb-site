export const DRAW_MS = 900;
const OUTLINE_DRAW_MS = 600;
// The bordered pieces fade their own border in with transition-colors (up to 300ms) when the hidden state ends;
// the strokes stay on top until it lands, or the line dips for those frames.
export const BORDER_HANDOFF_MS = 320;

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

// pathLength="1" keeps the dash maths independent of the stroke's size, so a re-measure mid-draw never jumps.
export const createStroke = <TagName extends "line" | "path">(tagName: TagName) => {
  const stroke = document.createElementNS(SVG_NAMESPACE, tagName);
  stroke.setAttribute("pathLength", "1");
  stroke.setAttribute("stroke-dasharray", "1 1");
  stroke.setAttribute("stroke-dashoffset", "1");
  return stroke;
};

/** Draws the strokes one after another at a constant speed, as a single pen moving through them. */
export const drawPen = (pen: SVGGeometryElement[], delay: number, duration = DRAW_MS) => {
  const lengths = pen.map((stroke) => stroke.getTotalLength());
  const total = sum(lengths) || 1;
  pen.forEach((stroke, index) => {
    stroke.setAttribute("stroke-dashoffset", "0");
    stroke.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: (duration * lengths[index]) / total,
      delay: delay + (duration * sum(lengths.slice(0, index))) / total,
      easing: "linear",
      fill: "backwards",
    });
  });
};

const OUTLINE_SIDES = ["top", "right", "bottom", "left"] as const;
type OutlineSide = (typeof OUTLINE_SIDES)[number];
// The grid's pen order: both start at the top-left corner and meet at the bottom-right.
const OUTLINE_PENS: OutlineSide[][] = [
  ["top", "right"],
  ["left", "bottom"],
];

/**
 * Hides an element (data-tracing, globals.css) and returns the function that traces its border in. Once the
 * trace closes, the element's own border takes over (so hover colours keep working) and its fill and content
 * fade in (data-revealed). The border colours are read here, before the hidden state makes them transparent.
 */
export const armOutline = (element: HTMLElement) => {
  const style = getComputedStyle(element);
  const borders = Object.fromEntries(
    OUTLINE_SIDES.map((side) => [
      side,
      {
        width: parseFloat(style.getPropertyValue(`border-${side}-width`)),
        color: style.getPropertyValue(`border-${side}-color`),
      },
    ]),
  ) as Record<OutlineSide, { width: number; color: string }>;
  element.setAttribute("data-tracing", "");

  return (delay: number) => {
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    const endpoints: Record<OutlineSide, number[]> = {
      top: [0, borders.top.width / 2, width, borders.top.width / 2],
      right: [width - borders.right.width / 2, 0, width - borders.right.width / 2, height],
      bottom: [0, height - borders.bottom.width / 2, width, height - borders.bottom.width / 2],
      left: [borders.left.width / 2, 0, borders.left.width / 2, height],
    };

    // Positioned over the border box: an absolute child is placed from the padding box, inside the border.
    const layer = document.createElementNS(SVG_NAMESPACE, "svg");
    layer.setAttribute("aria-hidden", "true");
    layer.classList.add("outline-lines");
    Object.assign(layer.style, {
      top: `${-borders.top.width}px`,
      left: `${-borders.left.width}px`,
      width: `${width}px`,
      height: `${height}px`,
    });
    element.append(layer);

    const createSide = (side: OutlineSide) => {
      const line = createStroke("line");
      ["x1", "y1", "x2", "y2"].forEach((name, index) => line.setAttribute(name, String(endpoints[side][index])));
      line.setAttribute("stroke", borders[side].color);
      line.setAttribute("stroke-width", String(borders[side].width));
      layer.append(line);
      return line;
    };
    OUTLINE_PENS.map((pen) => pen.filter((side) => borders[side].width > 0).map(createSide)).forEach((pen) =>
      drawPen(pen, delay, OUTLINE_DRAW_MS),
    );

    window.setTimeout(() => {
      element.removeAttribute("data-tracing");
      element.setAttribute("data-revealed", "");
    }, delay + OUTLINE_DRAW_MS);
    window.setTimeout(() => layer.remove(), delay + OUTLINE_DRAW_MS + BORDER_HANDOFF_MS);
  };
};
