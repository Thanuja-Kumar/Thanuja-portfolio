import { GraduationCap, Award } from "lucide-react";
import { SectionTitle } from "./AboutSection";

const education = [
  { degree: "M.Sc. Software Systems", school: "KG College of Arts and Science", year: "2023 – Present" },
  { degree: "Higher Secondary", school: "KG Girls Higher Secondary School", year: "2020 – 2023" },
];

const certifications = [
  { title: "Foundations of Coding Full-Stack", issuer: "Microsoft" },
  { title: "Introduction to Networking and Cloud Computing", issuer: "Microsoft" },
  { title: "SQL: A Practical Introduction for Querying Databases", issuer: "IBM" },
];

const EducationSection = () => (
  <section id="education" className="py-24 bg-secondary/40">
    <div className="container max-w-4xl">
      <SectionTitle icon={<GraduationCap className="w-5 h-5" />} title="Education" />
      <div className="space-y-4 mb-16">
        {education.map((e) => (
          <div key={e.degree} className="rounded-xl bg-card p-5 shadow-[var(--card-shadow)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-semibold font-heading text-foreground">{e.degree}</h3>
              <p className="text-sm text-muted-foreground">{e.school}</p>
            </div>
            <span className="text-sm font-medium text-primary shrink-0">{e.year}</span>
          </div>
        ))}
      </div>

      <SectionTitle icon={<Award className="w-5 h-5" />} title="Certifications" />
      <div className="space-y-4">
        {certifications.map((c) => (
          <div key={c.title} className="rounded-xl bg-card p-5 shadow-[var(--card-shadow)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="font-semibold font-heading text-foreground">{c.title}</h3>
            <span className="text-sm text-muted-foreground shrink-0">{c.issuer}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;
