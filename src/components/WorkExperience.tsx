import { ScrapbookImage } from "@/components/ui/scrapbook-image";

const workExperiences = [
  {
    role: "Product Design Intern",
    company: "Lilac Care",
    period: "October 2026 - December 2026",
    image: "/tranquilo_work.jpg",
    description: "Designed and improved app features to make therapy exercises more interactive, accessible, engaging, and intuitive. Also worked on making the client and therapist dashboards easier to navigate and use."
  },

  {
    role: "Associate Consultant Intern",
    company: "Mastercard Inc.",
    period: "May 2026 - August 2026",
    image: "/mastercard_work.jpg",
    description: "Worked with a Fortune 500 retailer and US-based credit union to solve business problems using data and analytics (Mastercard's Test and Learn platform). Ran experiments, analyzed customer behaviour, and helped turn findings into recommendations. I also got to present to senior leadership and visit clients onsite."
  },

  {
    role: "Product Operations Analyst Intern",
    company: "Royal Bank of Canada",
    period: "May 2025 - August 2025",
    image: "/rbc_work.png",
    description: "Worked on strategy and data analytics teams, launching a new intake process across teams. Built Tableau dashboards to analyze cost savings from automation initiatives."
  },

  {
    role: "Internal Audit Intern",
    company: "Prairie Payments Joint Venture",
    period: "May 2024 - December 2024",
    image: "/ppjv_work.jpg",
    description: "Worked with different teams to understand how their processes worked and where they could improve. Conducted audits and recommended changes to reduce risks and make operations more efficient."
  }
];

export const WorkExperience = () => {
  return (
    <section className="relative overflow-hidden bg-card px-6 pb-16 pt-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 flex items-center justify-center gap-4">
          <h2 className="text-center font-serif text-4xl font-bold text-foreground md:text-5xl">
            work experience
          </h2>
        </div>

        <div className="space-y-8">
          {workExperiences.map((exp, index) => (
            <div
              key={index}
              className="grid grid-cols-[5.5rem_1.25rem_1fr] gap-x-3 md:grid-cols-[8.5rem_1.5rem_1fr] md:gap-x-4"
            >
              <p className="pt-1 text-right text-xs leading-snug text-muted-foreground md:text-sm">
                {exp.period}
              </p>

              <div className="relative flex justify-center">
                {index < workExperiences.length - 1 ? (
                  <div className="absolute top-3 bottom-[-2rem] w-0.5 bg-primary/30" />
                ) : null}
                <div className="relative z-10 mt-1 h-4 w-4 rounded-full border-4 border-background bg-primary" />
              </div>

              <div className="relative rounded-xl bg-background p-6 shadow-warm-sm transition-shadow hover:shadow-warm-md">
                <div className="absolute top-4 right-4 opacity-90">
                  <ScrapbookImage
                    src={exp.image}
                    alt={`${exp.company} experience`}
                    arrowText=""
                    size="sm"
                    className="w-20 h-20"
                  />
                </div>

                <div className="mb-4 pr-24">
                  <h3 className="mb-1 font-serif text-2xl font-semibold text-foreground">
                    {exp.role}
                  </h3>
                  <p className="font-medium text-secondary">{exp.company}</p>
                </div>

                <p className="pr-24 text-muted-foreground">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
