import { useCallback, useEffect, useSyncExternalStore } from "react";
import { SECTIONS, VISITED_SECTIONS_KEY, type SectionPath } from "@/data/sections";

const listeners = new Set<() => void>();

const isSectionPath = (path: string): path is SectionPath =>
  SECTIONS.some((section) => section.path === path);

const readVisited = (): SectionPath[] => {
  try {
    const raw = sessionStorage.getItem(VISITED_SECTIONS_KEY);
    if (!raw) return ["/"];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return ["/"];
    const paths = parsed.filter((path): path is SectionPath => typeof path === "string" && isSectionPath(path));
    return paths.includes("/") ? paths : ["/", ...paths];
  } catch {
    return ["/"];
  }
};

let visitedState: SectionPath[] = typeof window === "undefined" ? ["/"] : readVisited();

const emit = () => {
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const getSnapshot = () => visitedState;

export const markSectionVisited = (path: string) => {
  if (!isSectionPath(path) || visitedState.includes(path)) return;
  visitedState = [...visitedState, path];
  sessionStorage.setItem(VISITED_SECTIONS_KEY, JSON.stringify(visitedState));
  emit();
};

export const useVisitedSections = (currentPath?: string) => {
  const visited = useSyncExternalStore(subscribe, getSnapshot, () => ["/"] as SectionPath[]);

  const markVisited = useCallback((path: SectionPath) => {
    markSectionVisited(path);
  }, []);

  useEffect(() => {
    if (currentPath) {
      markSectionVisited(currentPath);
    }
  }, [currentPath]);

  return { visited, markVisited };
};
