"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useTranslations } from "next-intl";
import { BrandLogo, ScrambleText } from "@/components/ui";
import { EXTERNAL_LINK_PROPS, MD_MEDIA_QUERY, RESUME_PATH, SECTION_IDS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocaleSwitch } from "./locale-switch";
import { MobileMenu } from "./mobile-menu";
import { NavReveal } from "./nav-reveal";

const MOBILE_MENU_ID = "mobile-menu";

const layoutTransition = { type: "spring", stiffness: 520, damping: 46 } as const;
const COMPACT_AFTER_PX = 4;
// Expanding only at the very top waited on the slow tail of a momentum scroll, so the way back opens earlier,
// while the hero's top still sits under the bar.
const EXPAND_BELOW_PX = 48;

// Between the two thresholds the state follows the scroll direction, so it is stepped on each scroll and only read
// in render: a snapshot that changed between React's reads would loop forever.
let isCompactNow = false;
let lastScrollY = 0;

// Below md the bar holds only the name, CV and menu toggle, too little to be worth compacting.
const updateIsCompact = () => {
  const offset = window.scrollY;
  const isInBetween = offset > COMPACT_AFTER_PX && offset < EXPAND_BELOW_PX;
  const isScrollingDown = offset > lastScrollY;
  const isScrollingUp = offset < lastScrollY;
  const wantsCompact = isInBetween
    ? isScrollingDown || (isCompactNow && !isScrollingUp)
    : offset >= EXPAND_BELOW_PX;
  isCompactNow = wantsCompact && window.matchMedia(MD_MEDIA_QUERY).matches;
  lastScrollY = offset;
};

const getIsCompact = () => isCompactNow;

const instantTransition = { duration: 0 } as const;

const subscribeToViewport = (onChange: () => void) => {
  const handleChange = () => {
    updateIsCompact();
    onChange();
  };
  updateIsCompact();
  window.addEventListener("scroll", handleChange, { passive: true });
  window.addEventListener("resize", handleChange);
  return () => {
    window.removeEventListener("scroll", handleChange);
    window.removeEventListener("resize", handleChange);
  };
};

const itemClassName = "flex items-center whitespace-nowrap border-l border-line text-sm";
const linkClassName = cn(
  itemClassName,
  "text-body transition-colors duration-200 ease-out-soft hover:bg-fg/5 hover:text-fg focus-visible:bg-fg/5",
);

/**
 * Pinned over the page rather than given a slot of its own: at rest it lies on the top edge of the hero, which is
 * taller by the nav's height to hold it, so the full bar always grows back over the hero and never over an empty
 * band. Scrolling compacts it into a floating bar straight away. The header around it is a click-through frame
 * that only positions the bar in the page gutter.
 * The floating fill stays 90% opaque because backdrop-filter does not render in every browser.
 */
export function SiteNav() {
  const t = useTranslations("nav");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  // The bar builds in its full shape and only compacts once built, so a reload restoring the scroll part way
  // through the trace can never shrink the bar under its own lines.
  const [isBuilt, setIsBuilt] = useState(false);
  const markBuilt = useCallback(() => setIsBuilt(true), []);
  const shouldCompact = useSyncExternalStore(subscribeToViewport, getIsCompact, () => false);
  const isCompact = shouldCompact && isBuilt;
  // Building the full bar on a scrolled page, the gutter above it would show the page passing behind; covering
  // it keeps the top-of-page look. The bar itself stays put, since its strokes were measured where it stands.
  const isGutterCovered = shouldCompact && !isBuilt;
  const navRef = useRef<HTMLElement>(null);

  // Centred, the floating bar's text-sized width leaves it on a fraction of a pixel, which blurs the dot mark;
  // once a layout animation ends the bar is nudged so the mark sits on whole pixels.
  const snapToPixelGrid = useCallback(() => {
    const nav = navRef.current;
    const logo = nav?.querySelector("[data-brand-logo]");
    if (!nav || !logo) return;
    nav.style.removeProperty("translate");
    const { x } = logo.getBoundingClientRect();
    nav.style.translate = `${Math.round(x) - x}px 0`;
  }, []);

  // Until built nothing animates, so nothing reports a layout animation's end; snap once the layout has landed.
  useEffect(() => {
    if (isBuilt) return;
    const frame = requestAnimationFrame(snapToPixelGrid);
    return () => cancelAnimationFrame(frame);
  }, [isBuilt, snapToPixelGrid]);
  const bottomRadius = isCompact ? 4 : 0;

  return (
    <MotionConfig reducedMotion="user" transition={isBuilt ? layoutTransition : instantTransition}>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex justify-center px-2 pt-2 sm:px-4 sm:pt-4 lg:px-6 lg:pt-6">
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 top-0 h-2 bg-bg transition-opacity duration-300 ease-out-soft sm:h-4 lg:h-6",
            isGutterCovered ? "opacity-100" : "opacity-0",
          )}
        />
        <motion.nav
          layout
          onLayoutAnimationStart={() => navRef.current?.style.removeProperty("translate")}
          onLayoutAnimationComplete={snapToPixelGrid}
          ref={navRef}
          style={{ borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomLeftRadius: bottomRadius, borderBottomRightRadius: bottomRadius }}
          className={cn(
            "reveal-nav pointer-events-auto flex overflow-hidden border border-line transition-colors duration-300 ease-out-soft",
            isCompact
              ? "h-12 bg-cell/90 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
              : "h-[66px] w-full bg-cell",
          )}
        >
          <motion.a
            layout
            href="#top"
            aria-label={t("home")}
            className={cn(
              linkClassName,
              "overflow-hidden border-l-0 text-fg",
              isCompact ? "shrink-0 px-3" : "flex-[3] px-4 md:flex-none md:px-6",
            )}
          >
            <motion.span layout="position">
              <BrandLogo isCompact={isCompact} isInstant={!isBuilt} />
            </motion.span>
          </motion.a>

          {SECTION_IDS.map((sectionId) => (
            <motion.a
              key={sectionId}
              layout
              href={`#${sectionId}`}
              className={cn(linkClassName, "hidden justify-center md:flex", isCompact ? "px-4" : "flex-1 px-4")}
            >
              <motion.span layout="position">
                <ScrambleText text={t(sectionId)} />
              </motion.span>
            </motion.a>
          ))}

          {/* An empty cell keeps the full bar on the page grid; compact, it is the only thing that goes. */}
          <AnimatePresence initial={false} mode="popLayout">
            {!isCompact && (
              <motion.div
                key="spacer"
                layout
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn(itemClassName, "hidden flex-[3] lg:flex")}
              />
            )}
          </AnimatePresence>

          <motion.div layout className={cn("hidden md:flex", isCompact ? "w-28" : "flex-[2]")}>
            <LocaleSwitch label={t("language")} linkClassName={linkClassName} className="w-full" />
          </motion.div>

          <motion.a
            layout
            href={RESUME_PATH}
            {...EXTERNAL_LINK_PROPS}
            className={cn(
              itemClassName,
              "reveal-wipe justify-center bg-fg font-medium text-bg transition-colors duration-200 ease-out-soft hover:bg-body",
              isCompact ? "px-4" : "flex-[2] px-4",
            )}
          >
            <motion.span layout="position">
              <span className="sm:hidden">{t("resume_short")}</span>
              <ScrambleText text={t("resume")} className="hidden sm:inline" />
            </motion.span>
          </motion.a>

          <button
            type="button"
            aria-label={t("menu")}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className={cn(itemClassName, "relative w-[66px] shrink-0 justify-center hover:bg-fg/5 md:hidden")}
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-px w-5 bg-fg transition-transform duration-300 ease-out-soft",
                isMenuOpen ? "rotate-45" : "-translate-y-[3px]",
              )}
            />
            <span
              aria-hidden="true"
              className={cn(
                "absolute h-px w-5 bg-fg transition-transform duration-300 ease-out-soft",
                isMenuOpen ? "-rotate-45" : "translate-y-[3px]",
              )}
            />
          </button>
        </motion.nav>
        <NavReveal navRef={navRef} onBuilt={markBuilt} />
        <MobileMenu id={MOBILE_MENU_ID} isOpen={isMenuOpen} onClose={closeMenu} />
      </header>
    </MotionConfig>
  );
}
