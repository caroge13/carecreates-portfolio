import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { futureProjects, projects, type Project } from "@/data/projects";
import { ScrapbookImage } from "@/components/ui/scrapbook-image";
import { cn } from "@/lib/utils";

const FLIP_DELAY_MS = 100;

const ProjectFlipCard = ({ project }: { project: Project }) => {
  const [enlarged, setEnlarged] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const delayRef = useRef<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const clearDelay = () => {
    if (delayRef.current !== null) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
  };

  const resetCard = () => {
    clearDelay();
    setFlipped(false);
    setEnlarged(false);
  };

  const startFlip = () => {
    setEnlarged(true);
    clearDelay();
    delayRef.current = window.setTimeout(() => {
      setFlipped(true);
    }, FLIP_DELAY_MS);
  };

  useEffect(() => () => clearDelay(), []);

  useEffect(() => {
    if (!flipped) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!cardRef.current?.contains(event.target as Node)) {
        resetCard();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [flipped]);

  const statusLabel =
    project.status === "in progress" && project.lifecycleStep
      ? `${project.status} · ${project.lifecycleStep}`
      : project.status;

  return (
    <div
      ref={cardRef}
      className="perspective-card h-[240px]"
      onMouseEnter={startFlip}
      onMouseLeave={resetCard}
      onPointerUp={(event) => {
        if (event.pointerType === "mouse") return;
        if (flipped) {
          resetCard();
        } else {
          startFlip();
        }
      }}
    >
      <div
        className={cn(
          "relative h-full w-full preserve-3d transition-transform duration-300 ease-out",
          enlarged && !flipped && "scale-105",
          enlarged && flipped && "scale-105",
        )}
        style={{ transform: `${enlarged ? "scale(1.05) " : ""}${flipped ? "rotateY(180deg)" : "rotateY(0deg)"}` }}
      >
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-border bg-card shadow-warm-md backface-hidden">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div
          className="absolute inset-0 flex flex-col rounded-2xl border border-border bg-card p-5 shadow-warm-lg backface-hidden"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="font-serif text-2xl font-semibold text-foreground">{project.title}</h3>
            <Link
              to={`/project/${project.id}`}
              className="rounded-full p-1 text-muted-foreground transition-colors hover:text-primary"
              aria-label={`Open ${project.title}`}
              onClick={(event) => event.stopPropagation()}
              onPointerUp={(event) => event.stopPropagation()}
            >
              <ExternalLink className="h-5 w-5" />
            </Link>
          </div>

          <div className="space-y-3 overflow-y-auto text-sm">
            <div>
              <p className="mb-1 font-medium text-secondary">vision</p>
              <p className="text-muted-foreground">{project.vision}</p>
            </div>
            <div>
              <p className="mb-1 font-medium text-secondary">impact</p>
              <p className="text-muted-foreground">{project.impact}</p>
            </div>
            <div>
              <p className="mb-1 font-medium text-secondary">status</p>
              <p className="text-muted-foreground">{statusLabel}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Projects = () => {
  return (
    <section className="relative overflow-hidden bg-background px-6 pb-16 pt-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 flex items-center justify-center gap-20">
          <div className="hidden md:block">
            <ScrapbookImage
              src="/projects_essential.jpg"
              alt="Ginger health shots"
              arrowText="essential for the grind"
              arrowDirection="bottom-left"
              size="sm"
            />
          </div>
          <h2 className="text-center font-serif text-4xl font-bold text-foreground md:text-5xl">
            featured projects
          </h2>
          <div className="hidden md:block">
            <ScrapbookImage
              src="/projects_teamwork.jpg"
              alt="Teamwork makes the dream work"
              arrowText="community+connection\n = dream teamwork"
              arrowDirection="top-right"
              size="sm"
              arrowTextOffsetX={0.3}
              arrowTextOffsetY="-30px"
              arrowTextTranslateX={25}
            />
          </div>
        </div>
        <p className="mb-12 text-center text-lg text-muted-foreground">
          a selection of product work i'm proud of :)
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectFlipCard key={project.id} project={project} />
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-2xl">
          <h3 className="mb-3 text-center font-serif text-2xl font-semibold text-foreground">future projects</h3>
          <div className="space-y-1 text-left text-base text-muted-foreground">
            {futureProjects.map((project) => (
              <p key={project.name}>
                <span className="text-foreground">{project.name}</span>
                {" — "}
                {project.vision}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
