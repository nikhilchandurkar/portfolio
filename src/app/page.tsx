import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { PersonalProjectsSection } from "@/components/PersonalProjectsSection";
import { FreelanceSection } from "@/components/FreelanceSection";
import { WritingSection } from "@/components/WritingSection";

export default function HomePage() {
  return (
    <div className="split-shell">
      <HeroSection />
      <div className="split-main">
        <PersonalProjectsSection />
        <FreelanceSection />
        <WritingSection />
      </div>
    </div>
  );
}
