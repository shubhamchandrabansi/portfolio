import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ProjectCard } from "@/components/projects/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering platforms and automation systems built to solve real-world advertising operations problems.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-28 pb-24 md:pt-36">
      <Container>
        <RevealOnScroll>
          <SectionLabel>Engineering Work</SectionLabel>
          <h1 className="text-balance mt-5 max-w-2xl font-heading text-4xl font-semibold tracking-tight text-text-primary md:text-5xl">
            Systems, platforms and automations built to solve real-world business problems.
          </h1>
        </RevealOnScroll>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <RevealOnScroll key={project.slug} delay={index * 0.06}>
              <ProjectCard project={project} />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </div>
  );
}
