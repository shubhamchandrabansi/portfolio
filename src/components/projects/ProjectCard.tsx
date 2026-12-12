import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { projectIllustrations } from "@/components/illustrations/ProjectIllustrations";

export function ProjectCard({
  project,
  prominent = false,
}: {
  project: Project;
  prominent?: boolean;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-border bg-bg-card transition-colors duration-300 hover:border-accent/50",
        prominent && "lg:flex-row",
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-bg-secondary",
          prominent && "lg:aspect-auto lg:w-1/2 lg:border-b-0 lg:border-r",
        )}
      >
        {project.image.src ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="bg-grid absolute inset-0 flex items-center justify-center p-4 transition-transform duration-500 group-hover:scale-[1.03]">
            <Illustration slug={project.slug} />
          </div>
        )}
      </div>

      <div className={cn("flex flex-1 flex-col p-6 md:p-7", prominent && "lg:w-1/2 lg:justify-center")}>
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent">
          {project.category}
        </span>
        <h3 className="mt-3 font-heading text-xl font-semibold text-text-primary md:text-2xl">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{project.description}</p>

        {project.impact && (
          <p className="mt-4 text-sm font-medium text-accent">{project.impact}</p>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technology.slice(0, 4).map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-text-primary transition-colors group-hover:text-accent">
          View Case Study
          <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

function Illustration({ slug }: { slug: string }) {
  const Graphic = projectIllustrations[slug];
  if (!Graphic) return null;
  return <Graphic />;
}
