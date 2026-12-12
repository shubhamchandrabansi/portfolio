import { Award } from "lucide-react";
import { achievements } from "@/data/achievements";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Leadership() {
  return (
    <section className="border-b border-border py-20 md:py-28">
      <Container>
        <RevealOnScroll>
          <SectionLabel>Leadership &amp; Achievements</SectionLabel>
          <h2 className="text-balance mt-5 font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
            Leadership beyond the workplace.
          </h2>
        </RevealOnScroll>

        <div className="mt-12 space-y-6">
          {achievements.map((achievement, index) => (
            <RevealOnScroll key={achievement.id} delay={index * 0.08}>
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
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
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
      </Container>
    </section>
  );
}
