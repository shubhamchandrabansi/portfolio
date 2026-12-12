import type { ExperienceItem } from "@/types";
import { cn } from "@/lib/utils";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { Badge } from "@/components/ui/Badge";

export function ExperienceTimeline({
  items,
  detailed = false,
}: {
  items: ExperienceItem[];
  detailed?: boolean;
}) {
  return (
    <div className="relative">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[9px]" />
      <div className="space-y-10">
        {items.map((item, index) => (
          <RevealOnScroll key={item.id} delay={index * 0.08}>
            <div className="relative pl-8 md:pl-10">
              <span
                className={cn(
                  "absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 md:h-4 md:w-4",
                  item.current
                    ? "border-accent bg-accent/20"
                    : "border-border bg-bg-card",
                )}
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-heading text-lg font-semibold text-text-primary md:text-xl">
                  {item.position}{" "}
                  <span className="text-text-secondary">— {item.company}</span>
                </h3>
                <span className="font-mono text-xs text-text-muted">
                  {item.startDate} – {item.endDate}
                </span>
              </div>
              {item.location && (
                <p className="mt-1 text-xs text-text-muted">{item.location}</p>
              )}

              <ul className="mt-4 space-y-2">
                {item.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility}
                    className="flex gap-3 text-sm leading-relaxed text-text-secondary"
                  >
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                    {responsibility}
                  </li>
                ))}
              </ul>

              {detailed && item.technologies && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              )}
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  );
}
