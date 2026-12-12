import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { getProjectBySlug, getRelatedProjects, projects } from "@/data/projects";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const relatedProjects = getRelatedProjects(project);

  return (
    <div className="pt-28 pb-24 md:pt-36">
      <Container>
        <RevealOnScroll>
          <Button href="/projects" variant="ghost" className="-ml-6 px-6">
            <ArrowLeft size={16} />
            Back to Projects
          </Button>
        </RevealOnScroll>

        <div className="mt-6 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <RevealOnScroll>
              <SectionLabel>{project.category}</SectionLabel>
              <h1 className="text-balance mt-5 font-heading text-4xl font-semibold tracking-tight text-text-primary md:text-5xl">
                {project.name}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary">
                {project.description}
              </p>
            </RevealOnScroll>

            {project.metrics && (
              <RevealOnScroll delay={0.08}>
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-xl border border-border bg-bg-card p-4">
                      <p className="font-heading text-xl font-semibold text-accent">{metric.value}</p>
                      <p className="mt-1 text-xs text-text-muted">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>
            )}
          </div>

          <RevealOnScroll delay={0.1}>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-bg-secondary">
              {project.image.src ? (
                <Image src={project.image.src} alt={project.image.alt} fill className="object-cover" />
              ) : (
                <div className="bg-grid absolute inset-0 flex flex-col items-center justify-center gap-2 p-6 text-center">
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-text-muted">
                    Project visual placeholder
                  </span>
                  <span className="font-heading text-sm text-text-secondary">{project.name}</span>
                </div>
              )}
            </div>
          </RevealOnScroll>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_0.5fr] lg:gap-16">
          <div className="space-y-14">
            <CaseStudySection title="Project Overview" delay={0}>
              <p className="leading-relaxed text-text-secondary">{project.caseStudy.overview}</p>
            </CaseStudySection>

            <CaseStudySection title="Business Problem" delay={0.04}>
              <p className="leading-relaxed text-text-secondary">
                {project.caseStudy.businessProblem}
              </p>
            </CaseStudySection>

            <CaseStudySection title="My Role & Ownership" delay={0.08}>
              <p className="leading-relaxed text-text-secondary">
                {project.caseStudy.roleAndOwnership}
              </p>
            </CaseStudySection>

            <CaseStudySection title="Solution Architecture" delay={0.12}>
              <p className="leading-relaxed text-text-secondary">
                {project.caseStudy.solutionArchitecture}
              </p>
              <div className="mt-5 flex items-center justify-center rounded-xl border border-dashed border-border bg-bg-card p-10 text-center">
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
                  Architecture diagram placeholder — add a sanitized diagram to public/images/projects
                </span>
              </div>
            </CaseStudySection>

            <CaseStudySection title="Core Features" delay={0.16}>
              <ul className="space-y-2">
                {project.caseStudy.coreFeatures.map((feature) => (
                  <li key={feature} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection title="Engineering Challenges" delay={0.2}>
              <ul className="space-y-2">
                {project.caseStudy.engineeringChallenges.map((challenge) => (
                  <li key={challenge} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection title="Measurable Outcomes" delay={0.24}>
              <ul className="space-y-2">
                {project.caseStudy.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-sm leading-relaxed text-text-secondary">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                    {outcome}
                  </li>
                ))}
              </ul>
            </CaseStudySection>
          </div>

          <div>
            <RevealOnScroll delay={0.1}>
              <div className="rounded-xl border border-border bg-bg-card p-6">
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
                  Technical Stack
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technology.map((tech) => (
                    <Badge key={tech} className="text-text-primary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {relatedProjects.length > 0 && (
          <div className="mt-24">
            <RevealOnScroll>
              <SectionLabel>Related Projects</SectionLabel>
              <h2 className="mt-5 font-heading text-2xl font-semibold tracking-tight text-text-primary md:text-3xl">
                More engineering work
              </h2>
            </RevealOnScroll>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {relatedProjects.map((related, index) => (
                <RevealOnScroll key={related.slug} delay={index * 0.06}>
                  <ProjectCard project={related} />
                </RevealOnScroll>
              ))}
            </div>
          </div>
        )}

        <div className="mt-20 flex justify-center">
          <Button href="/projects" variant="secondary">
            <ArrowLeft size={16} />
            Back to All Projects
          </Button>
        </div>
      </Container>
    </div>
  );
}

function CaseStudySection({
  title,
  children,
  delay = 0,
}: {
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <RevealOnScroll delay={delay}>
      <h2 className="font-heading text-xl font-semibold text-text-primary md:text-2xl">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </RevealOnScroll>
  );
}
