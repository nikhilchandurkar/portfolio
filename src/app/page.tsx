import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { ProfessionalWorkSection } from "@/components/ProfessionalWorkSection";
import { PersonalProjectTree } from "@/components/PersonalProjectTree";
import { WritingSection } from "@/components/WritingSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <hr className="soft-divider" />
      <ProfessionalWorkSection />
      <hr className="soft-divider" />
      <PersonalProjectTree />
      <hr className="soft-divider" />
      <WritingSection />
      <hr className="soft-divider" />
      <AboutSection />
      <hr className="soft-divider" />
      <ContactSection />
    </>
  );
}
