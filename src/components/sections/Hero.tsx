"use client";

import { motion } from "framer-motion";
import { Mail, ArrowRight, Download } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

const iconMap = { linkedin: LinkedinIcon, github: GithubIcon, email: Mail };

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="bg-grid relative overflow-hidden border-b border-border pt-36 pb-20 md:pt-44 md:pb-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg via-bg/95 to-bg" />
      <Container className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-mono text-xs uppercase tracking-[0.2em] text-accent"
          >
            {personalInfo.designation.toUpperCase()}
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-balance mt-6 font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-text-primary sm:text-5xl md:text-6xl"
          >
            {personalInfo.heroHeadline}
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-lg text-balance text-base leading-relaxed text-text-secondary md:text-lg"
          >
            {personalInfo.heroDescription}
          </motion.p>

          {!personalInfo.availability.isAvailable && personalInfo.availability.label && (
            <motion.div
              custom={3}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-border bg-bg-card px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="font-mono text-xs text-text-secondary">
                {personalInfo.availability.label}
              </span>
            </motion.div>
          )}

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="#featured-projects" variant="primary">
              Explore My Work
              <ArrowRight size={16} />
            </Button>
            <Button href={personalInfo.resumeUrl} variant="secondary" external>
              Download Resume
              <Download size={16} />
            </Button>
          </motion.div>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10 flex items-center gap-5"
          >
            {personalInfo.socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.icon === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="text-text-muted transition-colors hover:text-accent"
                >
                  <Icon size={20} />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -inset-4 -z-10 rounded-3xl border border-border/60" />
          <PortraitFrame
            src={personalInfo.profileImage.src}
            alt={personalInfo.profileImage.alt}
            initials="SC"
            priority
          />
        </motion.div>
      </Container>
    </section>
  );
}
