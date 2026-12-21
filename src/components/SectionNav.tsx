import { SECTIONS } from "@/data/sections";
import { useSectionTransition } from "@/context/SectionTransition";
import { useVisitedSections } from "@/hooks/useVisitedSections";
import { cn } from "@/lib/utils";

type SectionNavProps = {
  currentPath: string;
};

export const SectionNav = ({ currentPath }: SectionNavProps) => {
  const { navigateWithFade } = useSectionTransition();
  const { visited } = useVisitedSections(currentPath);

  return (
    <nav aria-label="Section navigation" className="w-full shrink-0 px-4 pt-6 pb-2">
      <ol className="flex flex-wrap items-end justify-center gap-x-2 gap-y-2 text-base text-foreground">
        {SECTIONS.map((section, index) => {
          const isCurrent = section.path === currentPath;
          const isVisited = visited.includes(section.path);

          return (
            <li key={section.path} className="flex items-end gap-2">
              <button
                type="button"
                onClick={() => navigateWithFade(section.path)}
                className={cn(
                  "flex flex-col items-center whitespace-nowrap bg-transparent p-0 text-base text-foreground transition-opacity",
                  isCurrent || isVisited ? "opacity-100" : "opacity-40",
                )}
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
                <span className="pb-0.5 text-foreground/70" aria-hidden="true">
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
