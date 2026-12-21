import { getSectionBackground, SECTIONS } from "@/data/sections";
import { useSectionTransition } from "@/context/SectionTransition";
import { useVisitedSections } from "@/hooks/useVisitedSections";
import { cn } from "@/lib/utils";

type SectionNavProps = {
  currentPath: string;
  trackVisit?: boolean;
};

export const SectionNav = ({ currentPath, trackVisit = true }: SectionNavProps) => {
  const { navigateWithFade } = useSectionTransition();
  const { visited } = useVisitedSections(trackVisit ? currentPath : undefined);

  return (
    <nav
      aria-label="Section navigation"
      className={cn("w-full shrink-0 px-4 pb-3 pt-4", getSectionBackground(currentPath))}
    >
      <ol className="flex flex-wrap items-end justify-center gap-x-2 gap-y-2 text-sm text-[hsl(var(--sage-dark))]">
        {SECTIONS.map((section, index) => {
          const isCurrent = section.path === currentPath;
          const isVisited = visited.includes(section.path);

          return (
            <li key={section.path} className="flex items-end gap-2">
              <button
                type="button"
                onClick={() => navigateWithFade(section.path)}
                className="flex flex-col items-center whitespace-nowrap bg-transparent p-0 text-sm text-[hsl(var(--sage-dark))] transition-opacity"
                style={{ opacity: isCurrent || isVisited ? 1 : 0.4 }}
                aria-current={isCurrent ? "page" : undefined}
              >
                <span className="mb-1 flex h-3 items-center justify-center">
                  {isCurrent ? (
                    <img src="/star.png" alt="" className="h-3 w-3 object-contain" />
                  ) : null}
                </span>
                <span>{section.label}</span>
              </button>
              {index < SECTIONS.length - 1 ? (
                <span className="pb-0.5 text-[hsl(var(--sage-dark))]/70" aria-hidden="true">
                  ·
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
