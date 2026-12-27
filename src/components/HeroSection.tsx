"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { ENABLE_PROFESSIONAL_CASE_STUDY } from "@/content/professionalCaseStudy";
import { useAtmosphere } from "./AtmosphereProvider";
import { HeroArtwork } from "./HeroArtwork";

export function HeroSection() {
  const { atmosphere } = useAtmosphere();
  const primaryHref = ENABLE_PROFESSIONAL_CASE_STUDY
    ? "#professional-work"
    : "#personal-projects";
  const primaryLabel = ENABLE_PROFESSIONAL_CASE_STUDY
    ? "Explore the API case study"
    : "Explore projects";

  const band = atmosphere.timeBand;
  const isCentered = band === "soft-studio";
  const isUltramarine = band === "ultramarine";

  return (
    <section
      id="top"
      aria-label="Introduction"
      className={`hero-section-root hero-variant-${band}`}
    >
      <div className="container-shell">
        <div className={`hero-grid ${isCentered ? "is-centered" : ""}`}>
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

            {band === "swiss-grid" && <div className="hero-swiss-rule" aria-hidden="true" />}

            <p
              style={{
                fontSize: "clamp(1.0625rem, 1.3vw, 1.1875rem)",
                lineHeight: 1.6,
                color: "var(--text-secondary)",
                maxWidth: "56ch",
                margin: isCentered ? "0 auto" : 0
              }}
            >
              I build Django APIs and tools that show what happens after a request is sent.
            </p>

            {/* Newsprint secondary metadata strip */}
            {band === "newsprint" && (
              <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.78rem", color: "var(--text-secondary)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", paddingBlock: "0.55rem" }}>
                <span>Pune, India</span>
                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>GitHub</a>
                <Link href="#writing" style={{ color: "inherit" }}>Writing</Link>
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: isCentered ? "center" : "flex-start",
                gap: "1rem",
                marginTop: isUltramarine ? "0.85rem" : "0.35rem"
              }}
            >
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

          <div className="hero-sculpture-col">
            {band === "swiss-grid" && (
              <div className="hero-swiss-index" aria-label="Quick index">
                <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                  INDEX
                </span>
                {ENABLE_PROFESSIONAL_CASE_STUDY && (
                  <a href="#professional-work" className="font-mono">00 · Cost Tracker</a>
                )}
                <a href="#chitchat" className="font-mono">01 · ChitChat</a>
                <a href="#portfolio-engine" className="font-mono">02 · Portfolio Engine</a>
              </div>
            )}
            <HeroArtwork />
          </div>
        </div>
      </div>
    </section>
  );
}
