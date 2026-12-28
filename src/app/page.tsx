import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { ProfessionalWorkSection } from "@/components/ProfessionalWorkSection";
import { PersonalProjectsSection } from "@/components/PersonalProjectsSection";
import { WritingSection } from "@/components/WritingSection";
import { AboutSection } from "@/components/AboutSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProfessionalWorkSection />
      <PersonalProjectsSection />
      <WritingSection />
      <AboutSection />
    </>
  );
}
