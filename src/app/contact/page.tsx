import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { contactCta, personalInfo } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ContactForm } from "@/components/forms/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Open to connecting on engineering challenges, automation platforms and technical leadership — reach out anytime.",
};

const iconMap = { linkedin: LinkedinIcon, github: GithubIcon, email: Mail };

export default function ContactPage() {
  return (
    <div className="bg-grid relative overflow-hidden pt-28 pb-24 md:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg via-bg/95 to-bg" />
      <Container className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <RevealOnScroll>
          <SectionLabel>Contact</SectionLabel>
          <h1 className="text-balance mt-5 font-heading text-4xl font-semibold tracking-tight text-text-primary md:text-5xl">
            {contactCta.headline}
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-text-secondary">
            {contactCta.description}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            {personalInfo.socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.icon === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-text-secondary transition-colors hover:text-accent"
                >
                  <Icon size={16} />
                  {link.icon === "email" ? personalInfo.email : link.label}
                </a>
              );
            })}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <div className="rounded-2xl border border-border bg-bg-card p-6 md:p-8">
            <ContactForm />
          </div>
        </RevealOnScroll>
      </Container>
    </div>
  );
}
