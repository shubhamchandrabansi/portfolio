import { ArrowRight } from "lucide-react";
import { experience } from "@/data/experience";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-border bg-bg-secondary py-20 md:py-28">
      <Container>
        <RevealOnScroll>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Professional Experience</SectionLabel>
              <h2 className="text-balance mt-5 font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
                Where I&apos;ve built and led.
              </h2>
            </div>
            <Button href="/experience" variant="secondary">
              Full Experience
              <ArrowRight size={16} />
            </Button>
          </div>
        </RevealOnScroll>

        <div className="mt-14">
          <ExperienceTimeline items={experience} />
        </div>
      </Container>
    </section>
  );
}
