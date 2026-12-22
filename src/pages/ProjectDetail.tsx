import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Github, Figma, ExternalLink, Presentation } from "lucide-react";
import { getProjectById, type ProjectContentValue } from "@/data/projects";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrapbookImage } from "@/components/ui/scrapbook-image";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const isUsableLink = (link?: string) => Boolean(link && !link.includes("placeholder"));

const getDeckEmbedUrl = (link?: string) => {
  if (!isUsableLink(link) || !link) return null;

  const googleMatch = link.match(/docs\.google\.com\/presentation\/d\/([^/]+)/);
  if (googleMatch) {
    return `https://docs.google.com/presentation/d/${googleMatch[1]}/embed?start=false&loop=false&delayms=3000`;
  }

  const figmaMatch = link.match(/figma\.com\/(deck|slides)\/([0-9a-zA-Z]{22,128})/);
  if (figmaMatch) {
    return `https://embed.figma.com/${figmaMatch[1]}/${figmaMatch[2]}?embed-host=share`;
  }

  return null;
};

const getDocEmbedUrl = (link?: string) => {
  if (!isUsableLink(link) || !link) return null;

  const googleMatch = link.match(/docs\.google\.com\/document\/d\/([^/]+)/);
  if (googleMatch) {
    return `https://docs.google.com/document/d/${googleMatch[1]}/preview`;
  }

  return null;
};

type ContentItem = {
  main: string;
  subItems?: string[];
  numberedItems?: Array<{ main: string; subItems?: string[] }>;
  image?: string;
  table?: { rows: string[][] };
};

const renderContentBody = (content: ProjectContentValue) => {
  if (Array.isArray(content)) {
    return (
      <ul className="space-y-2 text-muted-foreground">
        {content.map((item, idx) => {
          if (typeof item === "object" && item !== null && "main" in item) {
            const itemWithSub = item as ContentItem;
            return (
              <li key={idx} className="space-y-1">
                <div className="flex items-start">
                  <span className="mr-2 text-primary">•</span>
                  <span>{itemWithSub.main}</span>
                </div>
                {itemWithSub.subItems && itemWithSub.subItems.length > 0 && (
                  <ul className="ml-6 space-y-1">
                    {itemWithSub.subItems.map((subItem, subIdx) => (
                      <li key={subIdx} className="flex items-start text-sm text-muted-foreground/80">
                        <span className="mr-2 text-primary">◦</span>
                        <span>{subItem}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {itemWithSub.numberedItems && itemWithSub.numberedItems.length > 0 && (
                  <ol className="ml-6 list-inside list-decimal space-y-2">
                    {itemWithSub.numberedItems.map((numberedItem, numIdx) => (
                      <li key={numIdx} className="space-y-1">
                        <span className="text-muted-foreground">{numberedItem.main}</span>
                        {numberedItem.subItems && numberedItem.subItems.length > 0 && (
                          <ul className="ml-6 mt-1 space-y-1">
                            {numberedItem.subItems.map((subItem, subIdx) => (
                              <li key={subIdx} className="flex items-start text-sm text-muted-foreground/80">
                                <span className="mr-2 text-primary">◦</span>
                                <span>{subItem}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ol>
                )}
                {itemWithSub.table && (
                  <div className="ml-6 mt-3 overflow-x-auto">
                    <Table>
                      {itemWithSub.table.rows.length > 0 && (
                        <TableHeader>
                          <TableRow>
                            {itemWithSub.table.rows[0].map((header, headerIdx) => (
                              <TableHead key={headerIdx} className="font-semibold text-foreground">
                                {header}
                              </TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>
                      )}
                      <TableBody>
                        {itemWithSub.table.rows.slice(1).map((row, rowIdx) => (
                          <TableRow key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <TableCell key={cellIdx} className="align-top text-muted-foreground">
                                {cell}
                              </TableCell>
                            ))}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
                {itemWithSub.image && (
                  <div className="ml-6 mt-3">
                    <img
                      src={itemWithSub.image}
                      alt=""
                      className={`rounded-lg shadow-warm-md ${
                        itemWithSub.image.includes("User Journey") ? "w-full max-w-4xl" : "max-w-md"
                      }`}
                    />
                  </div>
                )}
              </li>
            );
          }

          return (
            <li key={idx} className="flex items-start">
              <span className="mr-2 text-primary">•</span>
              <span>{item as string}</span>
            </li>
          );
        })}
      </ul>
    );
  }

  return <p className="text-muted-foreground">{content}</p>;
};

const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectId ? getProjectById(projectId) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="text-center">
          <h1 className="mb-4 font-serif text-4xl font-bold text-foreground">project not found</h1>
          <p className="mb-6 text-muted-foreground">the project you're looking for doesn't exist :(</p>
          <Link to="/">
            <Button variant="outline">back to home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const showGithub = isUsableLink(project.githubLink);
  const showFigma = isUsableLink(project.figmaLink);
  const showWebsite = isUsableLink(project.websiteLink);
  const showDeck = isUsableLink(project.deckLink);
  const deckEmbedUrl = getDeckEmbedUrl(project.deckLink);
  const docEmbedUrl = getDocEmbedUrl(project.docLink);
  const contentKeys = Object.keys(project.projectContent || {});

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <Link to="/projects">
            <Button variant="ghost" className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />
              back to projects
            </Button>
          </Link>

          <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="mb-3 font-serif text-4xl font-bold text-foreground md:text-5xl">
                {project.title}
              </h1>
              <Badge
                variant={project.status === "completed" ? "default" : "secondary"}
                className={
                  project.status === "completed"
                    ? "border-green-500/30 bg-green-500/20 text-green-700 dark:text-green-400"
                    : "border-orange-500/30 bg-orange-500/20 text-orange-700 dark:text-orange-400"
                }
              >
                {project.status === "in progress" ? (
                  <>
                    {project.status}
                    {project.lifecycleStep && <span className="ml-1">• {project.lifecycleStep}</span>}
                  </>
                ) : (
                  project.status
                )}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              {showGithub ? (
                <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="gap-2">
                    <Github className="h-4 w-4" />
                    github
                  </Button>
                </a>
              ) : null}

              {showFigma ? (
                <a href={project.figmaLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="gap-2">
                    <Figma className="h-4 w-4" />
                    figma
                  </Button>
                </a>
              ) : null}

              {showWebsite ? (
                <a href={project.websiteLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    the app
                  </Button>
                </a>
              ) : null}

              {showDeck ? (
                <a href={project.deckLink} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="gap-2">
                    <Presentation className="h-4 w-4" />
                    slidedeck
                  </Button>
                </a>
              ) : null}
            </div>
          </div>

          <div className="mb-6 flex justify-center">
            <ScrapbookImage
              src={project.image}
              alt={`${project.title} main screenshot`}
              size="lg"
            />
          </div>

          <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          {project.vision ? (
            <div className="mb-6">
              <p className="mb-2 text-sm font-medium text-secondary">Vision:</p>
              <p className="text-base text-muted-foreground">{project.vision}</p>
            </div>
          ) : null}

          {project.impact ? (
            <div className="mb-6">
              <p className="mb-2 text-sm font-medium text-secondary">Impact:</p>
              <p className="text-base text-muted-foreground">{project.impact}</p>
            </div>
          ) : null}

          <div className="mb-8 flex flex-wrap gap-2">
            {project.skills.map((skill, idx) => (
              <Badge key={idx} variant="secondary" className="bg-primary/20 text-foreground">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {contentKeys.length > 0 ? (
          <>
            <Separator className="mb-8" />

            <div className="space-y-12">
              {contentKeys.map((sectionKey, index) => {
                const content = project.projectContent![sectionKey];
                const isSlideDeck =
                  sectionKey.toLowerCase().includes("slidedeck") ||
                  sectionKey.toLowerCase().includes("slide deck");
                const isDevelopment = sectionKey.toLowerCase().includes("development");
                const isFRD =
                  sectionKey.toLowerCase().includes("feature specification") ||
                  sectionKey.toLowerCase().includes("frd") ||
                  sectionKey.toLowerCase().includes("requirements document");

                return (
                  <div key={sectionKey} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted font-semibold text-muted-foreground">
                        {index + 1}
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-foreground">{sectionKey}</h3>
                    </div>

                    <div className="min-h-[100px] space-y-4 border-l-2 border-border ml-11 pl-4">
                      {renderContentBody(content)}

                      {isSlideDeck && deckEmbedUrl ? (
                        <AspectRatio
                          ratio={16 / 9}
                          className="overflow-hidden rounded-lg border border-border bg-muted"
                        >
                          <iframe
                            src={deckEmbedUrl}
                            title={`${project.title} slidedeck`}
                            allowFullScreen
                            className="h-full w-full"
                            style={{ border: "1px solid rgba(0, 0, 0, 0.1)" }}
                          />
                        </AspectRatio>
                      ) : null}

                      {isFRD && docEmbedUrl ? (
                        <div className="h-[min(80vh,720px)] overflow-hidden rounded-lg border border-border bg-muted">
                          <iframe
                            src={docEmbedUrl}
                            title={`${project.title} product requirements document`}
                            allowFullScreen
                            className="h-full w-full"
                            style={{ border: "1px solid rgba(0, 0, 0, 0.1)" }}
                          />
                        </div>
                      ) : null}

                      {isDevelopment && project.architectureContent ? (
                        <Link
                          to={`/project/${project.id}/architecture`}
                          className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary/80"
                        >
                          <span>detailed architecture documentation</span>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      ) : null}

                      {isFRD && project.frdContent ? (
                        <Link
                          to={`/project/${project.id}/frd`}
                          className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary/80"
                        >
                          <span>feature requirements document (FRD)</span>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
};

export default ProjectDetail;
