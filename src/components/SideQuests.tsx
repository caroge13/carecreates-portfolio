import { sideQuests } from "@/data/sideQuests";

const QuestDescriptionWithLink = ({ description, href }: { description: string; href: string }) => {
  const match = description.match(/^(.*?)(read more here)\s*$/i);

  if (!match) {
    return description;
  }

  return (
    <>
      {match[1]}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary underline-offset-2 hover:underline"
      >
        {match[2]}
      </a>
    </>
  );
};

export const SideQuests = () => {
  return (
    <section className="relative bg-background px-6 pb-16 pt-8">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mb-3 text-center font-serif text-4xl font-bold text-foreground md:text-5xl">
          side quests
        </h2>
        <p className="mb-10 text-center text-lg text-muted-foreground">
          smaller experiments and curiosities, off to the side of the main path
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sideQuests.map((quest) => (
            <article
              key={quest.id}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-warm-sm transition-all duration-300 hover:scale-105 hover:shadow-warm-lg"
            >
              <img src={quest.image} alt={quest.name} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-serif text-2xl font-semibold text-foreground">{quest.name}</h3>
                <p className="mb-2 text-sm font-medium text-primary">{quest.role}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {"href" in quest && quest.href ? (
                    <QuestDescriptionWithLink description={quest.description} href={quest.href} />
                  ) : (
                    quest.description
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
