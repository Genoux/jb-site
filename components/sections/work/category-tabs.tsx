"use client";

import { useTranslations } from "next-intl";
import { cellVariants, GridRow } from "@/components/grid";
import { StatusDot } from "@/components/ui";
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
              cellVariants({ span: "quarterPaired", hover: isActive ? "none" : "fill", selected: isActive }),
              "flex h-13 cursor-pointer items-center justify-between px-5 text-xs uppercase tracking-[0.08em]",
              !isActive && "text-muted",
            )}
          >
            <span className="flex items-center gap-2.5">
              {isActive && <StatusDot />}
              {filter === "all" ? t("all") : t(`categories.${filter}`)}
            </span>
            <span className="tracking-normal text-muted">{counts[filter]}</span>
          </button>
        );
      })}
    </GridRow>
  );
}
