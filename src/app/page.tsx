import { Hero } from "@/components/sections/Hero";
import { Metrics } from "@/components/sections/Metrics";
import { About } from "@/components/sections/About";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { TechnicalExpertise } from "@/components/sections/TechnicalExpertise";
import { Leadership } from "@/components/sections/Leadership";
import { ContactCta } from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <Metrics />
      <About />
      <ExperienceSection />
      <FeaturedProjects />
      <TechnicalExpertise />
      <Leadership />
      <ContactCta />
    </>
  );
}
