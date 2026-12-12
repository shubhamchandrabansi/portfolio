import { skillCategories } from "@/data/skills";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function TechnicalExpertise() {
  return (
    <section className="border-b border-border bg-bg-secondary py-20 md:py-28">
      <Container>
        <RevealOnScroll>
          <SectionLabel>Technical Expertise</SectionLabel>
          <h2 className="text-balance mt-5 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
            Tools I use to build and scale systems.
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <RevealOnScroll key={category.category} delay={index * 0.06}>
              <div className="h-full rounded-xl border border-border bg-bg-card p-6">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
                  {category.category}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} className="text-text-primary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
