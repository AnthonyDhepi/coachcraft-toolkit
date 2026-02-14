"use client";

import { useMemo, useState } from "react";

import { ToolCard } from "@/components/navigation/ToolCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "@/lib/tools";
import { useFavoriteTools } from "@/lib/tool-storage";

export function ToolsDirectory() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | ToolCategory>("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const { favorites, isFavorite, toggleFavorite } = useFavoriteTools();

  const filteredTools = useMemo(() => {
    return TOOLS.filter((tool) => {
      const matchesQuery =
        tool.title.toLowerCase().includes(query.toLowerCase()) ||
        tool.description.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === "all" || tool.category === category;
      const matchesFavorite = !favoritesOnly || favorites.includes(tool.slug);
      return matchesQuery && matchesCategory && matchesFavorite;
    });
  }, [category, favorites, favoritesOnly, query]);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Tools</h1>
        <p className="text-sm text-muted-foreground">
          Search, filter, and star calculators you use most.
        </p>
      </div>

      <div className="grid gap-4 rounded-lg border border-border/60 bg-card p-4 md:grid-cols-[1fr_220px_180px]">
        <div className="space-y-1.5">
          <Label htmlFor="tool-search">Search tools</Label>
          <Input
            id="tool-search"
            placeholder="e.g. BMR, hydration, pace"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="category-filter">Category</Label>
          <Select value={category} onValueChange={(value) => setCategory(value as "all" | ToolCategory)}>
            <SelectTrigger id="category-filter">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {TOOL_CATEGORIES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="favorites-filter">View</Label>
          <Select
            value={favoritesOnly ? "favorites" : "all"}
            onValueChange={(value) => setFavoritesOnly(value === "favorites")}
          >
            <SelectTrigger id="favorites-filter">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All tools</SelectItem>
              <SelectItem value="favorites">Favourites only</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredTools.map((tool) => (
          <ToolCard
            key={tool.slug}
            tool={tool}
            favorite={isFavorite(tool.slug)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
      {filteredTools.length === 0 ? (
        <p className="text-sm text-muted-foreground">No tools match your filters.</p>
      ) : null}
    </section>
  );
}
