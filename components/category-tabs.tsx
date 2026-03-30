"use client";

import { cn } from "@/lib/utils";
import { type Category, categoryLabels } from "@/lib/conditions";

interface CategoryTabsProps {
  selected: Category | "all";
  onSelect: (category: Category | "all") => void;
}

const tabs: { value: Category | "all"; label: string }[] = [
  { value: "all", label: "All" },
  ...Object.entries(categoryLabels).map(([value, label]) => ({
    value: value as Category,
    label,
  })),
];

export function CategoryTabs({ selected, onSelect }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          role="tab"
          aria-selected={selected === tab.value}
          onClick={() => onSelect(tab.value)}
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
            selected === tab.value
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
