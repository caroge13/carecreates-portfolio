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

        <div className="absolute top-[-8px] right-0 z-0 hidden opacity-90 md:right-[-180px] md:block">
          <ScrapbookImage
            src="/aboutme_headshot.jpg"
            alt="Caroline's photo"
            arrowText="me when i'm standing on business!"
            arrowDirection="top-right"
            size="sm"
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

        <p className="relative z-10 mx-auto mb-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          my friends call me care. i love being creative, and i'm happiest around hobbies, nature, people, and conversations about any of the three.
        </p>

        <div className="relative z-10 mb-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="bg-primary px-8 font-medium text-foreground shadow-warm-md transition-all hover:bg-primary/90 hover:shadow-warm-lg"
            onClick={() => navigateWithFade("/projects")}
          >
            view my work
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-secondary px-8 font-medium text-foreground hover:bg-secondary/10"
            onClick={() => navigateWithFade("/contact")}
          >
            get in touch
          </Button>
        </div>

        <div className="absolute bottom-[-8px] left-0 z-0 hidden opacity-90 md:left-[-160px] md:block">
          <ScrapbookImage
            src="/hero_puppers.jpg"
            alt="Puppy snapshot"
            arrowText="not my puppy but i \nlove her regardless"
            arrowDirection="top-left"
            size="sm"
            arrowTextOffsetX={-0.8}
            arrowTextOffsetY="-15px"
            arrowTextTranslateX={-50}
          />
        </div>

        <div className="relative z-10">
          <ArrowRight
            className="mx-auto h-6 w-6 cursor-pointer text-muted-foreground/45 transition-colors hover:text-muted-foreground"
            onClick={() => navigateWithFade("/projects")}
          />
        </div>
      </div>
    </section>
  );
};
