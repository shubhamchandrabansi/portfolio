import { metrics } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Metrics() {
  return (
    <section className="border-b border-border bg-bg-secondary py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {metrics.map((metric, index) => (
            <RevealOnScroll key={metric.label} delay={index * 0.08} className="h-full">
              <div className="flex h-full flex-col gap-2 bg-bg-card p-6 md:p-8">
                <span className="font-heading text-3xl font-semibold text-accent md:text-4xl">
                  <AnimatedCounter value={metric.value} />
                </span>
                <span className="text-sm font-medium text-text-primary">{metric.label}</span>
                <span className="text-xs leading-relaxed text-text-muted">
                  {metric.description}
                </span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-text-muted">
          Metrics reflect platform coverage and infrastructure built, not personal account management.
        </p>
      </Container>
    </section>
  );
}
