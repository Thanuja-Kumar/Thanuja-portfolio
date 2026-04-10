import { User } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="py-24">
    <div className="container max-w-3xl">
      <SectionTitle icon={<User className="w-5 h-5" />} title="About Me" />
      <p className="text-muted-foreground leading-relaxed text-lg">
        Motivated M.Sc. Software Systems student with strong programming, web development, and database skills. Experienced in full stack development, IoT, and mobile apps. Seeking internships to apply knowledge in real-world projects and build scalable software.
      </p>
    </div>
  </section>
);

export const SectionTitle = ({ icon, title }: { icon: React.ReactNode; title: string }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
      {icon}
    </div>
    <h2 className="text-3xl font-bold font-heading text-foreground">{title}</h2>
  </div>
);

export default AboutSection;
