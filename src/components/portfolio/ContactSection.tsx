import { useState } from "react";
import { Send, Mail, Linkedin, Github } from "lucide-react";
import { SectionTitle } from "./AboutSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message sent!", description: "Thanks for reaching out. I'll get back to you soon." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24">
      <div className="container max-w-2xl">
        <SectionTitle icon={<Send className="w-5 h-5" />} title="Get In Touch" />

        <form onSubmit={handleSubmit} className="space-y-4 mb-10">
          <Input
            placeholder="Your Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <Input
            type="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <Textarea
            placeholder="Your Message"
            rows={5}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <Send className="w-4 h-4 mr-2" /> Send Message
          </Button>
        </form>

        <div className="flex justify-center gap-4">
          {[
            { icon: Mail, href: "mailto:kumarthanuja6@gmail.com", label: "Email" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/thanujakumar2701", label: "LinkedIn" },
            { icon: Github, href: "https://github.com/Thanuja2701", label: "GitHub" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label={label}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
