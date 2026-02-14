"use client";

import { useEffect } from "react";

import { useRecentTools } from "@/lib/tool-storage";

export function ToolVisitTracker({ slug }: { slug: string }) {
  const { addRecentTool } = useRecentTools();

  useEffect(() => {
    addRecentTool(slug);
  }, [addRecentTool, slug]);

  return null;
}
