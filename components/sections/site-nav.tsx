"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useTranslations } from "next-intl";
import { ScrambleText } from "@/components/ui";
import { RESUME_PATH, SECTION_IDS } from "@/lib/site";
import { cn } from "@/lib/utils";
import { LocaleSwitch } from "./locale-switch";

const FLOAT_AFTER_PX = 80;

const subscribeToScroll = (onScroll: () => void) => {
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
};

const getIsFloating = () => window.scrollY > FLOAT_AFTER_PX;

const layoutTransition = { type: "spring", stiffness: 380, damping: 38 } as const;

const itemClassName = "flex items-center whitespace-nowrap border-l border-line text-sm";
const linkClassName = cn(
  itemClassName,
  "text-body transition-colors duration-200 ease-out-soft hover:bg-fg/5 hover:text-fg focus-visible:bg-fg/5",
);

/**
 * At the top the nav spans the frame like a grid row; once the page scrolls it shrinks into a floating
 * bar and spreads back on return. Motion's layout animation interpolates between the two layouts.
 * The header keeps a fixed height in flow, so the page below never shifts while the nav transforms.
 * Its fill stays 90% opaque because backdrop-filter does not render in every browser.
 */
export function SiteNav() {
  const t = useTranslations("nav");
  const isFloating = useSyncExternalStore(subscribeToScroll, getIsFloating, () => false);
  const bottomRadius = isFloating ? 4 : 0;

  return (
    <MotionConfig reducedMotion="user" transition={layoutTransition}>
      <header className="sticky top-0 z-30 flex h-[66px] items-start justify-center">
        <motion.nav
          layout
          style={{ borderTopLeftRadius: 4, borderTopRightRadius: 4, borderBottomLeftRadius: bottomRadius, borderBottomRightRadius: bottomRadius }}
          className={cn(
            "flex overflow-hidden border border-line transition-colors duration-300 ease-out-soft",
            isFloating
              ? "mt-3 h-12 bg-cell/90 shadow-[0_12px_32px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl"
              : "h-[66px] w-full bg-cell",
          )}
        >
          <motion.a
            layout
            href="#top"
            aria-label={t("home")}
            className={cn(
              linkClassName,
              "border-l-0 font-pixel text-fg hover:[--pixel-shape:20]",
              isFloating ? "px-4 text-lg" : "flex-[3] px-4 text-xl md:px-6 lg:flex-[2]",
            )}
          >
            <motion.span layout="position">John Barry</motion.span>
          </motion.a>

          {SECTION_IDS.map((sectionId) => (
            <motion.a
              key={sectionId}
              layout
              href={`#${sectionId}`}
              className={cn(linkClassName, "hidden justify-center md:flex", isFloating ? "px-4" : "flex-1 px-4")}
            >
              <motion.span layout="position">
                <ScrambleText text={t(sectionId)} />
              </motion.span>
            </motion.a>
          ))}

          <AnimatePresence initial={false} mode="popLayout">
            {!isFloating && (
              <motion.div
                key="location"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn(itemClassName, "hidden flex-[2] px-6 text-muted md:flex lg:flex-[3]")}
              >
                <span className="truncate">{t("location")}</span>
              </motion.div>
            )}
            {!isFloating && (
              <motion.div
                key="locale"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-[2]"
              >
                <LocaleSwitch label={t("language")} linkClassName={linkClassName} className="w-full" />
              </motion.div>
            )}
          </AnimatePresence>

          <motion.a
            layout
            href={RESUME_PATH}
            download
            className={cn(
              itemClassName,
              "justify-center bg-fg font-medium text-bg transition-colors duration-200 ease-out-soft hover:bg-body",
              isFloating ? "px-4" : "flex-[2] px-4",
            )}
          >
            <motion.span layout="position">
              <ScrambleText text={t("resume")} />
            </motion.span>
          </motion.a>
        </motion.nav>
      </header>
    </MotionConfig>
  );
}
