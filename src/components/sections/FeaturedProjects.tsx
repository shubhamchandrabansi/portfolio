import { ArrowRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="featured-projects" className="border-b border-border py-20 md:py-28">
      <Container>
        <RevealOnScroll>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Selected Engineering Work</SectionLabel>
              <h2 className="text-balance mt-5 font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
                Systems, platforms and automations built to solve real-world business problems.
              </h2>
            </div>
            <Button href="/projects" variant="secondary">
              All Projects
              <ArrowRight size={16} />
            </Button>
          </div>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <RevealOnScroll
              key={project.slug}
              delay={index * 0.08}
              className={index === 0 ? "lg:col-span-2" : undefined}
            >
              <ProjectCard project={project} prominent={index === 0} />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
