"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { cellVariants, GridRow } from "@/components/grid";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/projects";
import { cn } from "@/lib/utils";

export type CategoryFilter = "all" | ProjectCategory;

type CategoryTabsProps = {
  active: CategoryFilter;
  counts: Record<CategoryFilter, number>;
  onSelect: (filter: CategoryFilter) => void;
};

const FILTERS: CategoryFilter[] = ["all", ...PROJECT_CATEGORIES];

export function CategoryTabs({ active, counts, onSelect }: CategoryTabsProps) {
  const t = useTranslations("work");

  return (
    <GridRow role="group" aria-label={t("filter_label")}>
      {FILTERS.map((filter) => {
        const isActive = filter === active;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(filter)}
            className={cn(
              cellVariants({ span: "quarterPaired", hover: "raise" }),
              "flex h-14 cursor-pointer items-center justify-between px-5 text-sm md:px-6",
              isActive ? "text-fg" : "text-body hover:text-fg",
            )}
          >
            <span>{filter === "all" ? t("all") : t(`categories.${filter}`)}</span>
            <span className="tabular-nums text-muted">{counts[filter]}</span>
            {isActive && (
              <motion.span
                layoutId="category-indicator"
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-fg"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
          </button>
        );
      })}
    </GridRow>
  );
}
