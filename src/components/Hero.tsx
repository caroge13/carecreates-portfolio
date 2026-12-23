import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ScrapbookImage } from "@/components/ui/scrapbook-image";
import { useSectionTransition } from "@/context/SectionTransition";

export const Hero = () => {
  const { navigateWithFade } = useSectionTransition();

  return (
    <section className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-6 py-2">
      <div className="relative z-10 mx-auto max-w-4xl text-center animate-fade-in">
        <div className="mb-3">
          <span className="inline-block rounded-full bg-primary/20 px-4 py-2 text-sm font-medium text-foreground">
            computer science & business student @ western university
          </span>
        </div>

        <div className="absolute top-[-8px] right-[-20px] z-0 hidden opacity-90 md:right-[-180px] md:block">
          <ScrapbookImage
            src="/aboutme_headshot.jpg"
            alt="Caroline's photo"
            arrowText="me!"
            arrowDirection="top-right"
            size="sm"
            arrowOffsetY={-36}
            arrowTextOffsetX={0.35}
            arrowTextOffsetY="-8px"
            arrowTextTranslateX={24}
          />
        </div>

        <h1 className="relative z-10 mb-3 font-serif text-4xl font-bold leading-tight text-foreground md:text-7xl">
          hi! i'm{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            caroline
          </span>
        </h1>

        <p className="relative z-10 mx-auto mb-3 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-2xl">
          welcome to my world of collecting stories and building experiences
        </p>

        <div className="relative z-10 mx-auto mb-5 w-fit max-w-full">
          <div
            aria-hidden="true"
            className="invisible h-0 overflow-hidden font-serif text-4xl font-bold leading-tight md:text-7xl"
          >
            hi! i'm caroline
          </div>
          <p className="w-0 min-w-full text-base leading-relaxed text-muted-foreground md:text-lg">
            my friends call me care. i love thinking, trying new hobbies, and people!
          </p>
        </div>

        <div className="relative z-10 mx-auto mb-5 grid w-fit grid-cols-1 items-center justify-items-center gap-y-3 sm:grid-cols-[auto_0px_auto]">
          <Button
            size="lg"
            className="bg-primary px-8 font-medium text-foreground shadow-warm-md transition-all hover:bg-primary/90 hover:shadow-warm-lg sm:col-start-1 sm:row-start-1 sm:mr-1.5"
            onClick={() => navigateWithFade("/projects")}
          >
            view my work
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-secondary px-8 font-medium text-foreground hover:bg-secondary/10 sm:col-start-3 sm:row-start-1 sm:ml-1.5"
            onClick={() => navigateWithFade("/contact")}
          >
            get in touch
          </Button>
          <div className="relative mt-2 flex h-6 w-full items-center justify-center sm:col-start-2 sm:row-start-2 sm:w-0">
            <button
              type="button"
              aria-label="Next section"
              onClick={() => navigateWithFade("/projects")}
              className="group text-muted-foreground/45 transition-colors hover:text-muted-foreground sm:absolute sm:left-1/2 sm:top-0 sm:-translate-x-1/2"
            >
              <ArrowRight className="h-6 w-6 group-hover:animate-float" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-[-8px] left-0 z-0 hidden opacity-90 md:left-[-160px] md:block">
          <ScrapbookImage
            src="/hero_puppers.jpg"
            alt="Puppy snapshot"
            arrowText="not my puppy but i \nlove her regardless"
            arrowDirection="top-left"
            size="sm"
            arrowOffsetY={-68}
            arrowTextOffsetX={-0.8}
            arrowTextOffsetY="-15px"
            arrowTextTranslateX={-50}
            arrowTextShiftX={80}
            arrowTextShiftY={-25}
            arrowRotation={30}
          />
        </div>

      </div>
    </section>
  );
};
