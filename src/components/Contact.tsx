import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export const Contact = () => {
  return (
    <section className="flex min-h-0 flex-1 items-center overflow-hidden bg-card px-6 py-4">
      <div className="mx-auto w-full max-w-4xl text-center">
        <img
          src="/contactme_me.jpg"
          alt="Caroline"
          className="mx-auto mb-4 aspect-square w-28 rounded-full object-cover shadow-warm-md md:w-60"
        />
        <h2 className="mb-5 font-serif text-4xl font-bold text-foreground md:text-5xl">
          let's connect :)
        </h2>

        <div className="mb-6 flex flex-wrap justify-center gap-3">
          <Button
            className="h-11 w-[7.25rem] bg-primary px-3 text-foreground shadow-warm-md transition-all hover:bg-primary/90 hover:shadow-warm-lg"
            onClick={() => window.location.href = "mailto:carolinesyge@gmail.com"}
          >
            <Mail className="h-4 w-4" />
            email me
          </Button>

          <Button
            variant="outline"
            className="h-11 w-[7.25rem] border-2 border-secondary px-3 text-foreground hover:bg-secondary/10"
            onClick={() => window.open("https://linkedin.com/in/carolinege", "_blank")}
          >
            <Linkedin className="h-4 w-4" />
            linkedin
          </Button>

          <Link to="/resume">
            <Button
              variant="outline"
              className="h-11 w-[7.25rem] border-2 border-secondary px-3 text-foreground hover:bg-secondary/10"
            >
              <FileText className="h-4 w-4" />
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
              className="h-11 w-[7.25rem] border-2 border-primary bg-background px-3 text-foreground transition-colors hover:bg-primary/10"
            >
              <Github className="h-4 w-4" />
              github
            </Button>
          </a>
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-muted-foreground">
            © 2025 Caroline Ge. Built with <em>care</em> 🫶🏻
          </p>
        </div>
      </div>
    </section>
  );
};
