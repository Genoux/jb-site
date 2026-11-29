"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "#%&*+/<=>?@\\_";
const DURATION_MS = 480;

type ScrambleTextProps = {
  text: string;
  className?: string;
};

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/**
 * Decodes the text left to right through glyphs when the closest link or button is hovered or
 * focused. Only safe in monospace faces, where every glyph has the same advance and nothing reflows.
 */
export function ScrambleText({ text, className }: ScrambleTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = textRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const characters = [...text];
    let frame = 0;

    const scramble = () => {
      cancelAnimationFrame(frame);
      const startTime = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - startTime) / DURATION_MS, 1);
        const revealedCount = Math.floor(progress * characters.length);
        element.textContent = characters
          .map((character, position) => (position < revealedCount || character === " " ? character : randomGlyph()))
          .join("");
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const cleanUp = () => {
      cancelAnimationFrame(frame);
      element.textContent = text;
    };

    const hitArea = element.closest<HTMLElement>("a, button") ?? element;
    hitArea.addEventListener("pointerenter", scramble);
    hitArea.addEventListener("focus", scramble);
    return () => {
      hitArea.removeEventListener("pointerenter", scramble);
      hitArea.removeEventListener("focus", scramble);
      cleanUp();
    };
  }, [text]);

  return (
    <span ref={textRef} className={className}>
      {text}
    </span>
  );
}
