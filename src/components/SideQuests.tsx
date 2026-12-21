import { sideQuests } from "@/data/sideQuests";

export const SideQuests = () => {
  return (
    <section className="relative flex min-h-[calc(100vh-6rem)] flex-col overflow-hidden bg-background px-6 py-10">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mb-3 text-center font-serif text-4xl font-bold text-foreground md:text-5xl">
          side quests
        </h2>
        <p className="mb-10 text-center text-lg text-muted-foreground">
          smaller experiments and curiosities, off to the side of the main path
        </p>
      </div>

      <div
        data-horizontal-scroll
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-2 pb-8 pt-2 [scrollbar-width:thin]"
      >
        {sideQuests.map((quest) => (
          <article
            key={quest.id}
            className="w-[260px] shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-card shadow-warm-sm md:w-[300px]"
          >
            <img src={quest.image} alt={quest.name} className="h-44 w-full object-cover" />
            <div className="p-5">
              <h3 className="mb-2 font-serif text-2xl font-semibold text-foreground">{quest.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{quest.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
