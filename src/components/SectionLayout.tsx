import { useCallback, type ReactNode } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { useLocation } from "react-router-dom";
import { SectionNav } from "@/components/SectionNav";
import { useSectionTransition } from "@/context/SectionTransition";
import { getAdjacentSections } from "@/data/sections";
import { useSectionPager } from "@/hooks/useSectionPager";
import { cn } from "@/lib/utils";

type SectionLayoutProps = {
  children: ReactNode;
  fitViewport?: boolean;
};

export const SectionLayout = ({ children, fitViewport = false }: SectionLayoutProps) => {
  const location = useLocation();
  const { opacity, isTransitioning, navigateWithFade } = useSectionTransition();
  const { prev, next } = getAdjacentSections(location.pathname);
  const isHome = location.pathname === "/";

  const goPrev = useCallback(() => {
    if (prev) navigateWithFade(prev.path);
  }, [navigateWithFade, prev]);

  const goNext = useCallback(() => {
    if (next) navigateWithFade(next.path);
  }, [navigateWithFade, next]);

  const { showUpCue, showDownCue } = useSectionPager({
    enabled: !isTransitioning,
    isHome,
    canGoPrev: Boolean(prev),
    canGoNext: Boolean(next),
    onPrev: goPrev,
    onNext: goNext,
  });

  return (
    <div
      className={cn(
        "relative bg-background transition-opacity duration-300 ease-out",
        fitViewport ? "flex h-screen flex-col overflow-hidden" : "min-h-screen",
      )}
      style={{ opacity, pointerEvents: isTransitioning ? "none" : "auto" }}
    >
      {showUpCue ? (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-background via-background/80 to-transparent" />
      ) : null}
      {showDownCue ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-16 bg-gradient-to-t from-background/90 to-transparent" />
      ) : null}

      <SectionNav currentPath={location.pathname} />
      {children}

      {showUpCue ? (
        <button
          type="button"
          onClick={goPrev}
          className="fixed left-1/2 top-[4.75rem] z-50 -translate-x-1/2 animate-float text-muted-foreground"
          aria-label="Previous section"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      ) : null}

      {showDownCue && !isHome ? (
        <button
          type="button"
          onClick={goNext}
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-float text-muted-foreground"
          aria-label="Next section"
        >
          <ArrowDown className="h-6 w-6" />
        </button>
      ) : null}
    </div>
  );
};
