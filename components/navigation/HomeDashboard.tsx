"use client";

import Link from "next/link";

import { ToolCard } from "@/components/navigation/ToolCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TOOLS } from "@/lib/tools";
import { useFavoriteTools, useRecentTools } from "@/lib/tool-storage";

export function HomeDashboard() {
  const { recent } = useRecentTools();
  const { isFavorite, toggleFavorite } = useFavoriteTools();

  const mostUsed = TOOLS.filter((tool) => tool.mostUsed);
  const recentTools = TOOLS.filter((tool) => recent.includes(tool.slug)).sort(
    (a, b) => recent.indexOf(a.slug) - recent.indexOf(b.slug),
  );

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="font-display text-4xl font-semibold tracking-tight">CoachCraft Toolkit</h1>
        <p className="max-w-3xl text-sm text-muted-foreground">
          Practical coaching calculators for nutrition, strength, conditioning, and athlete monitoring.
          Every result is an estimate for planning, not a diagnosis or medical recommendation.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/tools"
            className="rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
          >
            Browse tools
          </Link>
          <Link
            href="/docs"
            className="rounded-md border border-border bg-card px-3 py-2 text-sm font-medium"
          >
            Read docs
          </Link>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Most Used</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {mostUsed.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              favorite={isFavorite(tool.slug)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Recent Tools</h2>
        {recentTools.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recentTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                favorite={isFavorite(tool.slug)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">No recent tools yet</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Open any calculator from the tools page to build your recent list.
              </p>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  );
}
