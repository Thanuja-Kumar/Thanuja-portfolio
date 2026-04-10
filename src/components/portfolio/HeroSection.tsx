import { Mail, Linkedin, Github, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="container relative z-10 text-center py-20">
        <div className="animate-fade-up">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
            Open to Internship Opportunities
          </div>
        </div>

        <h1 className="animate-fade-up-delay-1 text-5xl md:text-7xl font-extrabold font-heading tracking-tight text-foreground mb-4">
          Thanuja Kumar
        </h1>

        <p className="animate-fade-up-delay-2 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-8">
          M.Sc. Software Systems &nbsp;|&nbsp; Full Stack Developer &nbsp;|&nbsp; Internship Seeker
        </p>

        <div className="animate-fade-up-delay-3 flex flex-wrap justify-center gap-3">
          <Button asChild variant="default" size="lg">
            <a href="mailto:kumarthanuja6@gmail.com">
              <Mail className="w-4 h-4 mr-2" /> Email Me
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="https://www.linkedin.com/in/thanujakumar2701" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-4 h-4 mr-2" /> LinkedIn
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="https://github.com/Thanuja2701" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4 mr-2" /> GitHub
            </a>
          </Button>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
};

export default HeroSection;
