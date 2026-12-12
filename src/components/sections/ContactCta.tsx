import { Mail } from "lucide-react";
import { contactCta, personalInfo } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { ContactForm } from "@/components/forms/ContactForm";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

const iconMap = { linkedin: LinkedinIcon, github: GithubIcon, email: Mail };

export function ContactCta() {
  return (
    <section id="contact" className="bg-grid relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg via-bg/95 to-bg" />
      <Container className="relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <RevealOnScroll>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Get In Touch
          </p>
          <h2 className="text-balance mt-5 font-heading text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
            {contactCta.headline}
          </h2>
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
    </section>
  );
}
