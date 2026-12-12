import type { Metadata } from "next";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience as Technical Product Manager at Somo Media, Tech Lead and Full-Stack Developer at Pear Media LLC, plus university leadership and technical achievements.",
};

export default function ExperiencePage() {
  return (
    <div className="pt-28 pb-24 md:pt-36">
      <Container>
        <RevealOnScroll>
          <SectionLabel>Professional Experience</SectionLabel>
          <h1 className="text-balance mt-5 max-w-2xl font-heading text-4xl font-semibold tracking-tight text-text-primary md:text-5xl">
            A detailed look at where I&apos;ve built and led.
          </h1>
        </RevealOnScroll>

        <div className="mt-16">
          <ExperienceTimeline items={experience} detailed />
        </div>

        <div className="mt-24">
          <RevealOnScroll>
            <SectionLabel>University Leadership</SectionLabel>
            <h2 className="text-balance mt-5 max-w-2xl font-heading text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
              Distinct from professional experience, rooted in the same engineering mindset.
            </h2>
          </RevealOnScroll>

          <div className="mt-10 space-y-6">
            {achievements.map((achievement) => (
              <RevealOnScroll key={achievement.id}>
                <div className="grid gap-6 rounded-2xl border border-border bg-bg-card p-7 md:grid-cols-[auto_1fr] md:p-9">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-bg-secondary text-accent">
                    <Award size={22} />
                  </div>
                  <div>
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="font-heading text-lg font-semibold text-text-primary md:text-xl">
                        {achievement.organization}
                      </h3>
                      <span className="font-mono text-xs text-text-muted">
                        {achievement.startDate} – {achievement.endDate}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-accent">{achievement.position}</p>
                    <ul className="mt-4 space-y-2">
                      {achievement.achievements.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                        >
                          <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
