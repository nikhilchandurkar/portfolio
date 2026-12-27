import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedWorkSection } from "@/components/FeaturedWorkSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { WritingSection } from "@/components/WritingSection";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <hr className="soft-divider" />
      <ScrollReveal>
        <FeaturedWorkSection />
      </ScrollReveal>
      <hr className="soft-divider" />
      <ScrollReveal>
        <ProjectsSection />
      </ScrollReveal>
      <hr className="soft-divider" />
      <ScrollReveal>
        <ExperienceSection />
      </ScrollReveal>
      <hr className="soft-divider" />
      <ScrollReveal>
        <SkillsSection />
      </ScrollReveal>
      <hr className="soft-divider" />
      <ScrollReveal>
        <AboutSection />
      </ScrollReveal>
      <hr className="soft-divider" />
      <ScrollReveal>
        <WritingSection />
      </ScrollReveal>
      <hr className="soft-divider" />
      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>
    </>
  );
}
