import type { ReactElement } from "react";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { WorkExperience } from "@/components/WorkExperience";
import { SideQuests } from "@/components/SideQuests";
import { Contact } from "@/components/Contact";
import type { SectionPath } from "@/data/sections";

const HomeSection = () => (
  <div className="flex min-h-0 flex-1 flex-col">
    <Hero />
  </div>
);

export const SECTION_PAGES: Record<SectionPath, () => ReactElement> = {
  "/": HomeSection,
  "/projects": Projects,
  "/work": WorkExperience,
  "/side-quests": SideQuests,
  "/contact": Contact,
};

export const getSectionPage = (path: string) => {
  if (path in SECTION_PAGES) {
    return SECTION_PAGES[path as SectionPath];
  }
  return null;
};
