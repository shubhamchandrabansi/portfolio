import Link from "next/link";
import { Suspense } from "react";
import { Mail } from "lucide-react";
import { personalInfo, navLinks } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { CurrentYear } from "@/components/ui/CurrentYear";

const iconMap = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  email: Mail,
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Link href="/" className="font-heading text-lg font-semibold text-text-primary">
            SHUBHAM<span className="text-accent">.</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-text-secondary">
            {personalInfo.brandStatement}
          </p>
        </div>

        <div className="flex gap-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
              Navigate
            </p>
            <nav className="mt-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-text-muted">
              Connect
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {personalInfo.socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target={link.icon === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
                  >
                    <Icon size={14} />
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-border py-6 text-xs text-text-muted md:flex-row md:items-center md:justify-between">
        <p>
          &copy;{" "}
          <Suspense fallback={null}>
            <CurrentYear />
          </Suspense>{" "}
          {personalInfo.name}. All rights reserved.
        </p>
        <p className="font-mono">Built with Next.js &amp; Tailwind CSS</p>
      </Container>
    </footer>
  );
}
