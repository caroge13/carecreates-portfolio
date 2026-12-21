import { useCallback, useEffect, useState } from "react";
import { VISITED_SECTIONS_KEY, type SectionPath } from "@/data/sections";

const readVisited = (): SectionPath[] => {
  try {
    const raw = sessionStorage.getItem(VISITED_SECTIONS_KEY);
    if (!raw) return ["/"];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return ["/"];
    return parsed.includes("/") ? parsed : ["/", ...parsed];
  } catch {
    return ["/"];
  }
};

export const useVisitedSections = (currentPath?: string) => {
  const [visited, setVisited] = useState<SectionPath[]>(() =>
    typeof window === "undefined" ? ["/"] : readVisited(),
  );

  const markVisited = useCallback((path: SectionPath) => {
    setVisited((prev) => {
      if (prev.includes(path)) return prev;
      const next = [...prev, path];
      sessionStorage.setItem(VISITED_SECTIONS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  useEffect(() => {
    if (currentPath) {
      markVisited(currentPath as SectionPath);
    }
  }, [currentPath, markVisited]);

  return { visited, markVisited };
};
