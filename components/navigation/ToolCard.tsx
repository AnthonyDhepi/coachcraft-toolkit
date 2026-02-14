"use client";

import Link from "next/link";
import { Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ToolMeta } from "@/lib/tools";
import { cn } from "@/lib/utils";

type ToolCardProps = {
  tool: ToolMeta;
  favorite?: boolean;
  onToggleFavorite?: (slug: string) => void;
};

export function ToolCard({ tool, favorite = false, onToggleFavorite }: ToolCardProps) {
  return (
    <Card className="h-full border-border/60 transition-colors hover:border-primary/40">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg leading-tight">
            <Link href={`/tools/${tool.slug}`} className="hover:underline">
              {tool.title}
            </Link>
          </CardTitle>
          {onToggleFavorite ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Toggle favorite for ${tool.title}`}
              onClick={() => onToggleFavorite(tool.slug)}
            >
              <Star className={cn("h-4 w-4", favorite ? "fill-amber-400 text-amber-500" : "text-muted-foreground")} />
            </Button>
          ) : null}
        </div>
        <Badge className="w-fit border border-border/70 bg-secondary text-secondary-foreground">
          {tool.category}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{tool.description}</p>
      </CardContent>
    </Card>
  );
}
