import { type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import { BackToTop } from "@/components/BackToTop";
import { SectionNav } from "@/components/SectionNav";
import { getSectionPage } from "@/components/sectionPages";
import { useSectionTransition } from "@/context/SectionTransition";
import { getAdjacentSections, getSectionBackground } from "@/data/sections";
import { useSectionPager } from "@/hooks/useSectionPager";
import { cn } from "@/lib/utils";

type SectionLayoutProps = {
  children: ReactNode;
  fitViewport?: boolean;
};

const sideArrowClass =
  "group fixed top-1/2 z-50 -translate-y-1/2 text-muted-foreground/45 transition-colors hover:text-muted-foreground";

export const SectionLayout = ({ children, fitViewport = false }: SectionLayoutProps) => {
  const location = useLocation();
  const { progress, targetPath, isTransitioning, isAnimating, navigateWithFade } = useSectionTransition();
  const { prev, next } = getAdjacentSections(location.pathname);
  const isHome = location.pathname === "/";
  const isContact = location.pathname === "/contact";
  const IncomingPage = targetPath ? getSectionPage(targetPath) : null;
  const pageBackground = getSectionBackground(location.pathname);
  const incomingBackground = getSectionBackground(targetPath ?? location.pathname);

  const { showPrevCue, showNextCue } = useSectionPager({
    enabled: !isAnimating,
    prevPath: prev?.path ?? null,
    nextPath: next?.path ?? null,
  });

  return (
    <div
      className={cn(
        "relative",
        pageBackground,
        fitViewport ? "flex h-screen flex-col overflow-hidden" : "min-h-screen",
      )}
    >
      <div
        className={cn(
          "relative flex min-h-0 flex-1 flex-col",
          fitViewport ? "h-full" : "min-h-screen",
        )}
        style={{
          opacity: 1 - progress,
          pointerEvents: isTransitioning ? "none" : "auto",
        }}
      >
        <SectionNav currentPath={location.pathname} />

        <div className={cn("flex min-h-0 flex-1 flex-col px-10 md:px-14", !fitViewport && !isContact && "pb-16")}>
          {children}
        </div>
      </div>

      {showPrevCue && !isTransitioning ? (
        <button
          type="button"
          onClick={() => prev && navigateWithFade(prev.path)}
          className={cn(sideArrowClass, "left-3 md:left-4")}
          aria-label="Previous section"
        >
          <ArrowLeft className="h-6 w-6 group-hover:animate-float" />
        </button>
      ) : null}

      {showNextCue && !isHome && !isTransitioning ? (
        <button
          type="button"
          onClick={() => next && navigateWithFade(next.path)}
          className={cn(sideArrowClass, "right-3 md:right-4")}
          aria-label="Next section"
        >
          <ArrowRight className="h-6 w-6 group-hover:animate-float" />
        </button>
      ) : null}

      {IncomingPage && progress > 0 ? (
        <div
          className={cn("fixed inset-0 z-[60] overflow-auto", incomingBackground)}
          style={{ opacity: progress, pointerEvents: "none" }}
        >
          <div
            className={cn(
              targetPath === "/" || targetPath === "/contact" ? "flex h-screen flex-col overflow-hidden" : "min-h-screen",
            )}
          >
            <SectionNav currentPath={targetPath ?? location.pathname} trackVisit={false} />
            <div className={cn("flex min-h-0 flex-1 flex-col px-10 md:px-14", targetPath !== "/" && targetPath !== "/contact" && "pb-16")}>
              <IncomingPage />
            </div>
          </div>
        </div>
      ) : null}

      {!isHome && !isTransitioning ? <BackToTop /> : null}
    </div>
  );
};
