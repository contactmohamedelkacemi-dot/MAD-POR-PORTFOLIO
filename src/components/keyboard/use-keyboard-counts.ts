"use client";

/**
 * Keyboard press counts — LOCAL ONLY.
 * The realtime/socket sync was removed with the chat system; counts now live
 * in the visitor's own browser (localStorage), so the 3D keyboard still wears
 * down with use, just per-visitor instead of globally.
 */
import { useCallback, useEffect, useState } from "react";
import { SKILLS } from "@/data/constants";
import { mergeKeyboardCounts } from "./wear";

const skills = new Set(Object.values(SKILLS).map((skill) => skill.name));
const STORAGE_KEY = "portfolio:keyboard-counts";

export function useKeyboardCounts() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loaded, setLoaded] = useState(false);

  // Load this visitor's saved counts once.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          setCounts((previous) => mergeKeyboardCounts(previous, parsed, skills));
        }
      }
    } catch {
      /* private mode / corrupted value — start fresh */
    }
    setLoaded(true);
  }, []);

  // Persist on every change (after the initial load).
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
    } catch {
      /* storage full / unavailable — counts stay in memory */
    }
  }, [counts, loaded]);

  const recordPress = useCallback((skill: string) => {
    if (!skills.has(skill)) return;
    setCounts((previous) => ({
      ...previous,
      [skill]: (previous[skill] ?? 0) + 1,
    }));
  }, []);

  return {
    counts,
    total: Object.values(counts).reduce((sum, count) => sum + count, 0),
    available: true,
    recordPress,
  };
}
