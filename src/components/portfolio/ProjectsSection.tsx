import { FolderOpen, ExternalLink, Github } from "lucide-react";
import { SectionTitle } from "./AboutSection";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Plant Guardian Dashboard",
    subtitle: "IoT & Full Stack",
    description: "Real-time plant nutrient monitoring system with SMS alerts for abnormal conditions.",
    tech: ["Node.js", "React", "ESP32", "MEMS Mic"],
    github: "https://github.com/Thanuja2701",
  },
  {
    title: "AI Question Paper Generator",
    subtitle: "Web Development",
    description: "Automatically generate structured question papers from question banks with customizable patterns.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Thanuja2701",
  },
  {
    title: "Invisible Shield: AI-Powered Voice SOS",
    subtitle: "Women Safety Mobile App",
    description: "Android app with speech recognition, real-time location tracking, and emergency alerts for women's safety.",
    tech: ["Android Studio", "Speech Recognition", "Location API"],
    github: "https://github.com/Thanuja2701",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24">
    <div className="container max-w-4xl">
      <SectionTitle icon={<FolderOpen className="w-5 h-5" />} title="Projects" />
      <div className="space-y-6">
        {projects.map((p) => (
          <div
            key={p.title}
            className="rounded-xl bg-card p-6 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow border border-border/60"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
              <div>
                <h3 className="text-xl font-bold font-heading text-foreground">{p.title}</h3>
                <span className="text-sm text-muted-foreground">{p.subtitle}</span>
              </div>
              <div className="flex gap-2 shrink-0">
                <Button asChild variant="outline" size="sm">
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-1" /> View Code
                  </a>
                </Button>
                <Button asChild size="sm">
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-1" /> Live Demo
                  </a>
                </Button>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">{p.description}</p>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <Badge key={t} variant="secondary" className="font-normal text-xs">{t}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
