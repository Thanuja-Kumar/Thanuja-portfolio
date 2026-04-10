import { Code2 } from "lucide-react";
import { SectionTitle } from "./AboutSection";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  { label: "Programming", skills: ["C", "C++", "Python", "Java"] },
  { label: "Web", skills: ["HTML", "CSS", "JavaScript"] },
  { label: "Back-End", skills: ["Node.js", "REST APIs"] },
  { label: "Databases", skills: ["SQL", "Oracle"] },
  { label: "Tools", skills: ["Git", "GitHub", "Visual Studio", "Android Studio"] },
  { label: "Soft Skills", skills: ["Problem-solving", "Teamwork", "Communication"] },
];

const SkillsSection = () => (
  <section id="skills" className="py-24 bg-secondary/40">
    <div className="container max-w-4xl">
      <SectionTitle icon={<Code2 className="w-5 h-5" />} title="Skills" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat) => (
          <div key={cat.label} className="rounded-xl bg-card p-5 shadow-[var(--card-shadow)] hover:shadow-[var(--card-shadow-hover)] transition-shadow">
            <h3 className="font-semibold font-heading text-foreground mb-3">{cat.label}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((s) => (
                <Badge key={s} variant="secondary" className="font-normal">{s}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
