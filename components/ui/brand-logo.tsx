"use client";

import type { CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * "JOHN BARRY" drawn on the circle grid of the JB favicon mark. Sizes follow consecutive Fibonacci numbers, cell
 * 13 : circle 8 : dot 3. Compact, the name gives way to the mark: the initials as data, J = 0x4A and B = 0x42,
 * sixteen bits read row by row into a 4×4 grid, a one as a circle and a zero as a faint dot.
 */
const CELL = 13;
const CIRCLE = 8;
const DOT = 3;
const ROWS = 5;
const MARK_SIDE = 4;
const MARK_CELL_PX = 6;

const GLYPHS: Record<string, string[]> = {
  J: ["..#", "..#", "..#", "#.#", ".#."],
  O: [".#.", "#.#", "#.#", "#.#", ".#."],
  H: ["#.#", "#.#", "###", "#.#", "#.#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  B: ["##.", "#.#", "##.", "#.#", "##."],
  A: [".#.", "#.#", "###", "#.#", "#.#"],
  R: ["##.", "#.#", "##.", "#.#", "#.#"],
  Y: ["#.#", "#.#", ".#.", ".#.", ".#."],
  " ": ["..", "..", "..", "..", ".."],
};

const MARK_BITS = [..."JB"].flatMap((character) =>
  [...character.charCodeAt(0).toString(2).padStart(8, "0")].map((bit) => bit === "1"),
);

const EMPTY_COLUMN = Array<boolean>(ROWS).fill(false);

const COLUMNS = [..."JOHN BARRY"].flatMap((letter, index, letters) => {
  const glyph = GLYPHS[letter];
  const columns = [...glyph[0]].map((_, column) => glyph.map((row) => row[column] === "#"));
  const isWordEnd = index === letters.length - 1 || letter === " " || letters[index + 1] === " ";
  return isWordEnd ? columns : [...columns, EMPTY_COLUMN];
});

const centerOf = (index: number) => index * CELL + CELL / 2;

function GridDot({ column, row, isOne }: { column: number; row: number; isOne: boolean }) {
  return (
    <circle
      cx={centerOf(column)}
      cy={centerOf(row)}
      r={(isOne ? CIRCLE : DOT) / 2}
      opacity={isOne ? 1 : 0.5}
    />
  );
}

// Every size is a whole number of pixels per grid cell, so each dot lands on the pixel grid.
const nameCells = (count: number) => `calc(var(--logo-cell) * ${count})`;
const MARK_PX = MARK_CELL_PX * MARK_SIDE;

const FADE = "opacity 200ms var(--ease-out-soft)";

/**
 * The name at 5px per grid cell from sm up and 4px below, or compact, the mark at MARK_CELL_PX so it stays legible.
 * The two crossfade; the box takes its new size at once so the nav lays out around the final state.
 */
export function BrandLogo({
  isCompact = false,
  isInstant = false,
  className,
}: {
  isCompact?: boolean;
  /** Skips the crossfade, for a state the page loads into rather than scrolls into. */
  isInstant?: boolean;
  className?: string;
}) {
  const isReduced = useReducedMotion() ?? false;
  const transition = isReduced || isInstant ? "none" : FADE;

  // An even height keeps the drawing on whole pixels when the even-height nav centres it.
  const boxStyle: CSSProperties = isCompact
    ? { width: MARK_PX, height: MARK_PX }
    : { width: nameCells(COLUMNS.length), height: `round(up, ${nameCells(ROWS)}, 2px)` };

  return (
    <span
      data-brand-logo
      className={cn("relative block shrink-0 [--logo-cell:4px] sm:[--logo-cell:5px]", className)}
      style={boxStyle}
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${COLUMNS.length * CELL} ${ROWS * CELL}`}
        fill="currentColor"
        className="absolute top-0 left-0"
        style={{ width: nameCells(COLUMNS.length), height: nameCells(ROWS), opacity: isCompact ? 0 : 1, transition }}
      >
        {COLUMNS.flatMap((column, columnIndex) =>
          column.map((isOne, row) => <GridDot key={`${columnIndex}-${row}`} column={columnIndex} row={row} isOne={isOne} />),
        )}
      </svg>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${MARK_SIDE * CELL} ${MARK_SIDE * CELL}`}
        fill="currentColor"
        className="absolute top-0 left-0"
        style={{ width: MARK_PX, height: MARK_PX, opacity: isCompact ? 1 : 0, transition }}
      >
        {MARK_BITS.map((isOne, index) => (
          <GridDot key={index} column={index % MARK_SIDE} row={Math.floor(index / MARK_SIDE)} isOne={isOne} />
        ))}
      </svg>
    </span>
  );
}
