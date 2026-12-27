import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { ENABLE_PROFESSIONAL_CASE_STUDY } from "@/content/professionalCaseStudy";
import { HeroSculpture } from "./HeroSculpture";

export function HeroSection() {
  const primaryHref = ENABLE_PROFESSIONAL_CASE_STUDY
    ? "#professional-work"
    : "#personal-projects";
  const primaryLabel = ENABLE_PROFESSIONAL_CASE_STUDY
    ? "Explore the API case study"
    : "Explore projects";

  return (
    <section id="top" aria-label="Introduction">
      <div className="container-shell">
        <div className="hero-grid">
          {/* 7 Columns: Calm, Spacious Introduction */}
          <div className="hero-intro-col">
            <div
              className="font-mono"
              style={{
                fontSize: "0.84rem",
                color: "var(--text-secondary)"
              }}
            >
              Python backend developer · Pune, India
            </div>

            <h1 className="hero-display-name">
              Nikhil
              <br className="hero-name-break" />{" "}
              Chandurkar
            </h1>

            <p
              style={{
                fontSize: "clamp(1.0625rem, 1.3vw, 1.1875rem)",
                lineHeight: 1.6,
                color: "var(--text-secondary)",
                maxWidth: "56ch",
                margin: 0
              }}
            >
              I build Django APIs and tools that show what happens after a request is sent.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem", marginTop: "0.35rem" }}>
              <Link href={primaryHref} className="btn-primary">
                <span>{primaryLabel}</span>
                <ArrowDown size={15} aria-hidden="true" />
              </Link>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-text-link"
              >
                <span>View GitHub</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 5 Columns: Liquid-glass loop sculpture aligned to descending path */}
          <div className="hero-sculpture-col">
            <HeroSculpture showWeather />
            <div className="hero-stem-connector" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
