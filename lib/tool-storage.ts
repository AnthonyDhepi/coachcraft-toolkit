"use client";

import { useCallback, useMemo, useState } from "react";

const FAVORITES_KEY = "coachcraft-favorites";
const RECENT_KEY = "coachcraft-recent";

function readArray(key: string): string[] {
  const raw = window.localStorage.getItem(key);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === "string");
    }
  } catch {
    return [];
  }

  return [];
}

export function useFavoriteTools() {
  const [favorites, setFavorites] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : readArray(FAVORITES_KEY),
  );

  const toggleFavorite = useCallback((slug: string) => {
    setFavorites((current) => {
      const next = current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug];
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavorite = useMemo(() => {
    const favoriteSet = new Set(favorites);
    return (slug: string) => favoriteSet.has(slug);
  }, [favorites]);

  return { favorites, toggleFavorite, isFavorite };
}

export function useRecentTools() {
  const [recent, setRecent] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : readArray(RECENT_KEY),
  );

  const addRecentTool = useCallback((slug: string) => {
    setRecent((current) => {
      const next = [slug, ...current.filter((item) => item !== slug)].slice(0, 6);
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { recent, addRecentTool };
}
