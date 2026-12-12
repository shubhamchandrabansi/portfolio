import { Code2, Cpu, Users } from "lucide-react";
import { aboutContent, focusAreas, personalInfo } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ArrowRight } from "lucide-react";

const icons = [Code2, Cpu, Users];

export function About() {
  return (
    <section id="about" className="border-b border-border py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <RevealOnScroll>
          <PortraitFrame
            src={personalInfo.profileImage.src}
            alt={personalInfo.profileImage.alt}
            initials="SC"
            className="max-w-sm"
          />
        </RevealOnScroll>

        <div>
          <RevealOnScroll>
            <SectionLabel>About Me</SectionLabel>
            <h2 className="text-balance mt-5 font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
              {aboutContent.heading}
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <div className="mt-6 space-y-4 text-text-secondary">
              {aboutContent.biography.map((paragraph) => (
                <p key={paragraph} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15}>
            <Button href="/about" variant="secondary" className="mt-6">
              More About Me
              <ArrowRight size={16} />
            </Button>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {focusAreas.map((area, index) => {
                const Icon = icons[index];
                return (
                  <div
                    key={area.title}
                    className="rounded-xl border border-border bg-bg-card p-5"
                  >
                    <Icon size={20} className="text-accent" />
                    <p className="mt-3 font-heading text-sm font-medium text-text-primary">
                      {area.title}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-text-muted">
                      {area.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
