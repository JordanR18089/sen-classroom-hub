"use client";

import { useState, useMemo } from "react";
import { Hero } from "@/components/hero";
import { SearchBar } from "@/components/search-bar";
import { CategoryTabs } from "@/components/category-tabs";
import { ConditionCard } from "@/components/condition-card";
import { type Category, conditions, searchConditions } from "@/lib/conditions";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");

  const filtered = useMemo(() => {
    let results = searchConditions(query);
    if (category !== "all") {
      results = results.filter((c) => c.category === category);
    }
    return results;
  }, [query, category]);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12">
      <Hero />

      <div className="space-y-4">
        <SearchBar value={query} onChange={setQuery} />
        <CategoryTabs selected={category} onSelect={setCategory} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((condition) => (
          <ConditionCard key={condition.id} condition={condition} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 text-center text-muted-foreground">
          <p className="text-lg">No conditions found</p>
          <p className="text-sm mt-1">
            Try a different search term or category filter.
          </p>
        </div>
      )}
    </div>
  );
}
