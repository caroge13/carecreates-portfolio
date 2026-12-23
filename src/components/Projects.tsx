import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { projectBacklog, projects, type Project } from "@/data/projects";
import { ScrapbookImage } from "@/components/ui/scrapbook-image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const FLIP_DELAY_MS = 100;

const ProjectFlipCard = ({ project }: { project: Project }) => {
  const navigate = useNavigate();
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

  const openDetails = () => {
    navigate(`/project/${project.id}`);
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
      className="perspective-card h-[320px]"
      onMouseEnter={startFlip}
      onMouseLeave={resetCard}
      onPointerUp={(event) => {
        if (event.pointerType === "mouse") return;
        if (flipped) {
          openDetails();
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
        <div className="absolute inset-0 flex items-center justify-center backface-hidden">
          <div className="h-[220px] w-[220px] overflow-hidden rounded-full border border-border bg-card shadow-warm-md">
            <img
              src={project.image || ""}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <Link
          to={`/project/${project.id}`}
          aria-label={`Open ${project.title}`}
          className="absolute inset-0 flex flex-col rounded-2xl border border-border bg-card p-5 shadow-warm-lg backface-hidden"
          style={{ transform: "rotateY(180deg)" }}
          onClick={(event) => {
            if (!flipped) {
              event.preventDefault();
            }
          }}
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="font-serif text-2xl font-semibold text-foreground">{project.title}</h3>
            <Badge
              variant={project.status === "completed" ? "default" : "secondary"}
              className={
                project.status === "completed"
                  ? "shrink-0 border-green-500/30 bg-green-500/20 text-green-700"
                  : "shrink-0 border-orange-500/30 bg-orange-500/20 text-orange-700"
              }
            >
              {statusLabel}
            </Badge>
          </div>

          <div className="space-y-3 overflow-y-auto text-sm">
            {project.description ? (
              <p className="text-muted-foreground">{project.description}</p>
            ) : null}
            {project.skills.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {project.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-primary/20 text-foreground">
                    {skill}
                  </Badge>
                ))}
              </div>
            ) : null}
            {project.vision ? (
              <div>
                <p className="mb-1 font-medium text-secondary">vision</p>
                <p className="text-muted-foreground">{project.vision}</p>
              </div>
            ) : null}
            {project.impact ? (
              <div>
                <p className="mb-1 font-medium text-secondary">impact</p>
                <p className="text-muted-foreground">{project.impact}</p>
              </div>
            ) : null}
          </div>
        </Link>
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
              arrowText="teamwork makes \nthe dream work"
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

        <div className="mx-auto mt-16 max-w-4xl">
          <h3 className="mb-3 text-center font-serif text-2xl font-semibold text-foreground">future projects</h3>
          <div className="grid grid-cols-[minmax(8rem,12rem)_1fr] gap-x-6 gap-y-3 text-left text-base">
            {projectBacklog.map((project) => (
              <div key={project.name} className="contents">
                <p className="text-foreground">{project.name}</p>
                <p className="text-muted-foreground">{project.vision}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
