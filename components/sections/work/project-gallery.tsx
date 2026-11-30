"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { LG_MEDIA_QUERY } from "@/lib/site";
import { cn } from "@/lib/utils";

type ProjectGalleryProps = {
  title: string;
  images: string[];
  isExpanded: boolean;
  onToggleExpanded: () => void;
  className?: string;
};

const controlClassName =
  "flex size-11 cursor-pointer items-center justify-center border border-line-strong bg-cell/80 text-fg backdrop-blur-sm transition-[background-color,border-color,opacity] duration-200 ease-out-soft hover:border-fg hover:bg-cell-raised";

// Revealed on hover, always shown where there is no hover to reveal them.
const revealClassName =
  "opacity-0 group-hover/gallery:opacity-100 group-focus-within/gallery:opacity-100 [@media(hover:none)]:opacity-100";

/**
 * A native scroll-snap track, so touch swipes, trackpads and arrow keys all move between images
 * without a gesture library.
 */
export function ProjectGallery({ title, images, isExpanded, onToggleExpanded, className }: ProjectGalleryProps) {
  const t = useTranslations("project");
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const hasSeveralImages = images.length > 1;

  // Browsers should re-snap after a resize but do not while the width animates, which leaves the
  // track stranded between two images once the panel slides back in. Pin it on every size change.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(() =>
      track.scrollTo({ left: activeIndexRef.current * track.clientWidth, behavior: "instant" }),
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const showImage = (index: number) => {
    const track = trackRef.current;
    track?.scrollTo({ left: index * track.clientWidth });
  };

  const syncActiveIndex = () => {
    const track = trackRef.current;
    if (!track) return;
    activeIndexRef.current = Math.round(track.scrollLeft / track.clientWidth);
    setActiveIndex(activeIndexRef.current);
  };

  const toggleFromImage = () => {
    if (window.matchMedia(LG_MEDIA_QUERY).matches) onToggleExpanded();
  };

  return (
    <div data-gallery className={cn("group/gallery relative overflow-hidden bg-bg", className)}>
      <div
        ref={trackRef}
        onScroll={syncActiveIndex}
        tabIndex={0}
        aria-label={t("gallery", { title })}
        className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto"
      >
        {images.map((src, index) => (
          <div
            key={src}
            onClick={toggleFromImage}
            className={cn("relative h-full w-full shrink-0 snap-center", isExpanded ? "lg:cursor-zoom-out" : "lg:cursor-zoom-in")}
          >
            <Image
              src={src}
              alt={t("image_alt", { title, index: index + 1 })}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-contain"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        data-gallery-expand
        onClick={onToggleExpanded}
        aria-label={isExpanded ? t("collapse") : t("expand")}
        aria-pressed={isExpanded}
        className={cn(controlClassName, revealClassName, "absolute top-4 right-4 hidden lg:flex")}
      >
        <ExpandIcon isExpanded={isExpanded} />
      </button>

      {activeIndex > 0 && (
        <button
          type="button"
          onClick={() => showImage(activeIndex - 1)}
          aria-label={t("previous")}
          className={cn(controlClassName, revealClassName, "absolute top-1/2 left-4 -translate-y-1/2")}
        >
          <ChevronIcon direction="left" />
        </button>
      )}
      {activeIndex < images.length - 1 && (
        <button
          type="button"
          data-gallery-next
          onClick={() => showImage(activeIndex + 1)}
          aria-label={t("next")}
          className={cn(controlClassName, revealClassName, "absolute top-1/2 right-4 -translate-y-1/2")}
        >
          <ChevronIcon direction="right" />
        </button>
      )}

      {hasSeveralImages && (
        <p
          aria-live="polite"
          className="absolute bottom-4 left-4 border border-line-strong bg-cell/80 px-3 py-1.5 text-xs text-body tabular-nums backdrop-blur-sm"
        >
          {activeIndex + 1} / {images.length}
        </p>
      )}
    </div>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className="size-4">
      <path d={direction === "left" ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"} />
    </svg>
  );
}

function ExpandIcon({ isExpanded }: { isExpanded: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" className="size-4">
      <path
        d={
          isExpanded
            ? "M6 2.5V6H2.5M10 2.5V6h3.5M6 13.5V10H2.5M10 13.5V10h3.5"
            : "M2.5 6V2.5H6M13.5 6V2.5H10M2.5 10v3.5H6M13.5 10v3.5H10"
        }
      />
    </svg>
  );
}
