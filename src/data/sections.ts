export const SECTIONS = [
  { path: "/", label: "home" },
  { path: "/projects", label: "projects" },
  { path: "/work", label: "work experience" },
  { path: "/side-quests", label: "side quests" },
  { path: "/contact", label: "contact me" },
] as const;

export type SectionPath = (typeof SECTIONS)[number]["path"];

export const VISITED_SECTIONS_KEY = "visited-sections";

export const isSectionPath = (path: string): path is SectionPath =>
  SECTIONS.some((section) => section.path === path);

export const getSectionIndex = (path: string) =>
  SECTIONS.findIndex((section) => section.path === path);

export const getAdjacentSections = (path: string) => {
  const index = getSectionIndex(path);
  return {
    prev: index > 0 ? SECTIONS[index - 1] : null,
    next: index >= 0 && index < SECTIONS.length - 1 ? SECTIONS[index + 1] : null,
  };
};
