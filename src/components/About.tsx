import { ScrapbookImage } from "@/components/ui/scrapbook-image";

export const About = () => {
  return (
    <section className="py-20 px-6 bg-card relative overflow-hidden">
      <div className="max-w-4xl mx-auto animate-slide-up">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-8 text-center">
          who am i?
        </h2>
        
        <div className="bg-background rounded-2xl p-8 md:p-12 shadow-warm-md relative">
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Hey there! I'm Caroline, but my friends call me Care. I'm a Computer Science and Business student at Western University with a passion for elevating the human experience through technology. I love being creative (and need to be), and am obsessed with hobbies, nature, people, and talking about any of these three.
          </p>
          
        </div>
      </div>
    </section>
  );
};
