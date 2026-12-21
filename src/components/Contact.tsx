import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export const Contact = () => {
  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center bg-card px-6 pb-16 pt-8">
      <div className="mx-auto w-full max-w-4xl text-center">
        <img
          src="/me1.jpg"
          alt="Caroline"
          className="mx-auto mb-6 aspect-square w-[min(21rem,100%)] rounded-full object-cover shadow-warm-md md:w-70"
        />
        <h2 className="mb-6 font-serif text-4xl font-bold text-foreground md:text-5xl">
          let's connect :)
        </h2>

        <div className="mb-12 flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            className="bg-primary text-foreground shadow-warm-md transition-all hover:bg-primary/90 hover:shadow-warm-lg"
            onClick={() => window.location.href = "mailto:carolinesyge@gmail.com"}
          >
            <Mail className="mr-2 h-5 w-5" />
            email me
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="border-2 border-secondary text-foreground hover:bg-secondary/10"
            onClick={() => window.open("https://linkedin.com/in/carolinege", "_blank")}
          >
            <Linkedin className="mr-2 h-5 w-5" />
            linkedin
          </Button>

          <Link to="/resume">
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-secondary text-foreground hover:bg-secondary/10"
            >
              <FileText className="mr-2 h-5 w-5" />
              resume
            </Button>
          </Link>

          <a
            href="https://github.com/caroge13"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              className="border-2 border-primary bg-background text-foreground transition-colors hover:bg-primary/10"
            >
              <Github className="mr-2 h-4 w-4" />
              github
            </Button>
          </a>
        </div>

        <div className="border-t border-border pt-8">
          <p className="mb-4 text-muted-foreground">
            © 2025 Caroline Ge. Built with <em>care</em> 🫶🏻
          </p>
        </div>
      </div>
    </section>
  );
};
