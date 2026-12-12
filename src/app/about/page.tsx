import type { Metadata } from "next";
import { Download } from "lucide-react";
import { personalInfo, aboutContent, focusAreas } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tech Lead and Full-Stack Engineer with a career spanning full-stack development, automation platform architecture and engineering leadership.",
};

const philosophy = [
  {
    title: "Build for scale from day one",
    description:
      "Systems should be architected to handle growth in data, team size and business complexity without requiring a rewrite.",
  },
  {
    title: "Automate the repeatable",
    description:
      "If a workflow is done more than once, it's a candidate for automation. Reliable systems free people to focus on judgment calls.",
  },
  {
    title: "Lead through ownership",
    description:
      "Technical leadership means owning outcomes end-to-end — architecture decisions, delivery timelines and the people executing them.",
  },
];

const interests = [
  "System design & distributed architecture",
  "Advertising technology & API integrations",
  "Applied AI in business automation",
  "Engineering team growth & mentorship",
];

export default function AboutPage() {
  return (
    <div className="pt-28 md:pt-36">
      <Container>
        <RevealOnScroll>
          <SectionLabel>About</SectionLabel>
          <h1 className="text-balance mt-5 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-text-primary md:text-5xl">
            {aboutContent.heading}
          </h1>
        </RevealOnScroll>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <RevealOnScroll>
            <PortraitFrame
              src={personalInfo.profileImage.src}
              alt={personalInfo.profileImage.alt}
              initials="SC"
              className="max-w-sm"
            />
            <Button href={personalInfo.resumeUrl} variant="secondary" external className="mt-6 w-full">
              Download Resume
              <Download size={16} />
            </Button>
          </RevealOnScroll>

          <div className="space-y-14">
            <RevealOnScroll>
              <h2 className="font-heading text-xl font-semibold text-text-primary">
                Career Journey
              </h2>
              <div className="mt-5 space-y-4 text-text-secondary">
                {aboutContent.biography.map((paragraph) => (
                  <p key={paragraph} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.08}>
              <h2 className="font-heading text-xl font-semibold text-text-primary">
                Engineering Philosophy
              </h2>
              <div className="mt-5 space-y-5">
                {philosophy.map((item) => (
                  <div key={item.title} className="border-l-2 border-accent/40 pl-5">
                    <p className="font-medium text-text-primary">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.12}>
              <h2 className="font-heading text-xl font-semibold text-text-primary">
                Leadership Approach
              </h2>
              <p className="mt-5 leading-relaxed text-text-secondary">
                I lead by staying close to the architecture and the code, not just the roadmap.
                Growing a team from one engineer to seven meant building clear ownership
                boundaries, investing in code review as a teaching tool, and making technical
                decisions that the team could execute confidently without me in every loop.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.16}>
              <h2 className="font-heading text-xl font-semibold text-text-primary">
                Areas of Interest
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {interests.map((interest) => (
                  <li
                    key={interest}
                    className="flex gap-3 rounded-lg border border-border bg-bg-card px-4 py-3 text-sm text-text-secondary"
                  >
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                    {interest}
                  </li>
                ))}
              </ul>
            </RevealOnScroll>

            <RevealOnScroll delay={0.2}>
              <div className="grid gap-4 sm:grid-cols-3">
                {focusAreas.map((area) => (
                  <div key={area.title} className="rounded-xl border border-border bg-bg-card p-5">
                    <p className="font-heading text-sm font-medium text-text-primary">
                      {area.title}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-text-muted">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </Container>
      <div className="h-24" />
    </div>
  );
}
