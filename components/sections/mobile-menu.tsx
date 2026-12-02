"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { MD_MEDIA_QUERY, SECTION_IDS } from "@/lib/site";
import { LocaleSwitch } from "./locale-switch";

const easeOutSoft = [0.22, 1, 0.36, 1] as const;

type MobileMenuProps = {
  id: string;
  isOpen: boolean;
  onClose: () => void;
};

export function MobileMenu({ id, isOpen, onClose }: MobileMenuProps) {
  const t = useTranslations("nav");

  useEffect(() => {
    if (!isOpen) return;
    const desktopQuery = window.matchMedia(MD_MEDIA_QUERY);
    const closeOnEscape = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    desktopQuery.addEventListener("change", onClose);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
      desktopQuery.removeEventListener("change", onClose);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id={id}
          // The sticky nav sits lower at the top of the page than once stuck; scroll is locked while the menu is
          // open, so its bottom edge, read once on open, holds.
          ref={(menu) => {
            if (menu?.parentElement) menu.style.top = `${menu.parentElement.getBoundingClientRect().bottom}px`;
          }}
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.45, ease: easeOutSoft }}
          className="pointer-events-auto fixed inset-x-0 bottom-0 bg-bg px-2 pb-2 sm:px-4 sm:pb-4 md:hidden"
        >
          <nav
            aria-label={t("menu")}
            className="texture-lattice relative flex h-full flex-col divide-y divide-line overflow-hidden rounded-b-[4px] border border-t-0 border-line bg-cell"
          >
            {SECTION_IDS.map((sectionId, linkIndex) => (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                onClick={onClose}
                className="group overflow-hidden bg-bg/75 px-5 py-6 transition-colors duration-200 ease-out-soft hover:bg-cell-raised/90"
              >
                {/* Starts past the bottom padding and the À accent so the word rises out of the row's lower rule. */}
                <motion.span
                  initial={{ y: "175%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.6, delay: 0.12 + linkIndex * 0.06, ease: easeOutSoft }}
                  className="block font-pixel text-5xl text-fg group-hover:[--pixel-shape:20]"
                >
                  {t(sectionId)}
                </motion.span>
              </a>
            ))}
            <div aria-hidden="true" className="flex-1" />
            <div className="grid h-16 grid-cols-2 divide-x divide-line">
              <p className="flex items-center bg-bg/75 px-5 text-sm text-muted">{t("location")}</p>
              <LocaleSwitch
                label={t("language")}
                linkClassName="flex items-center bg-bg/75 text-sm text-body hover:bg-cell-raised/90"
                className="divide-x divide-line"
              />
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
