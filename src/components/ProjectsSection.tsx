"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { projects } from "@/content/projects";
import type { ProjectCategory } from "@/content/types";
import { GitHubIcon } from "./BrandIcons";
import { ProjectPreviewFrame } from "./ProjectPreviewFrame";
import { AnimatedScoreCounter } from "./AnimatedScoreCounter";
import { RevealText } from "./RevealText";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Backend & APIs",
  "Python / Django",
  "AI / OCR",
  "Freelance & Web"
];

/**
 * Interactive Asymmetric Spotlight Stage + Horizontal Selector Deck.
 * Surfaces both anonymized banking analytics/KYC architectures and public builds.
 */
export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<string>("working-capital-risk-ews");

  const visibleProjects = projects;

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return visibleProjects;
    return visibleProjects.filter((p) => p.category.includes(selectedCategory));
  }, [selectedCategory, visibleProjects]);

  const activeProject =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? visibleProjects[0];

  const countFor = (cat: "All" | ProjectCategory) => {
    if (cat === "All") return visibleProjects.length;
    return visibleProjects.filter((p) => p.category.includes(cat)).length;
  };

  return (
    <section id="projects" className="section-pad" aria-labelledby="projects-heading">
      <div className="container-shell">
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            marginBottom: "1.4rem"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.38rem" }}>
              01 / WORK &amp; ANALYTICAL SYSTEMS
            </div>
            <RevealText
              id="projects-heading"
              as="h2"
              text="Banking analytics, gateways & shipped products."
              className="section-heading"
            />
            <p className="section-lead">
              Inspect interactive banking risk dashboards, multi-provider verification flows, and live web systems below.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-btn"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category} ({countFor(category)})
              </button>
            ))}
          </div>
        </div>

        {/* One-line summary + sequential project telemetry strip */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            paddingBlock: "0.85rem",
            borderTop: "1px solid var(--border-strong)",
            borderBottom: "1px solid var(--border)",
            marginBottom: "1.75rem"
          }}
        >
          <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 500 }}>
            <strong style={{ color: "var(--text-primary)" }}>{activeProject.title}:</strong>{" "}
            {activeProject.tagline}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
              <AnimatedScoreCounter value={`${filtered.length}`} delayMs={0} className="font-mono" />
              <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>matching builds</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
              <AnimatedScoreCounter value={`${activeProject.stack.length}`} delayMs={180} className="font-mono" />
              <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>core technologies</span>
            </div>
          </div>
        </div>

        {/* Interactive Stage Spotlight */}
        <div
          key={activeProject.id}
          className="project-spotlight-grid spotlight-enter"
          style={{ position: "relative", zIndex: 1, marginBottom: "1.65rem" }}
        >
          <div>
            <ProjectPreviewFrame project={activeProject} tall />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "0.9rem",
              padding: "0.25rem 0"
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--accent)", fontWeight: 700 }}>
                {activeProject.ownershipLabel}
              </span>
              <h3 style={{ fontSize: "clamp(1.35rem, 2.3vw, 1.75rem)", fontWeight: 700 }}>
                {activeProject.title}
              </h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.5 }}>
                {activeProject.tagline}
              </p>

              <ul
                style={{
                  margin: "0.15rem 0 0",
                  paddingLeft: "1.1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.38rem",
                  color: "var(--text-primary)",
                  fontSize: "0.86rem",
                  lineHeight: 1.45
                }}
              >
                {activeProject.technicalHighlights.slice(0, 3).map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>

              {activeProject.confidentialityNote && (
                <p
                  style={{
                    margin: "0.15rem 0 0",
                    fontSize: "0.73rem",
                    color: "var(--text-secondary)",
                    fontStyle: "italic",
                    opacity: 0.85
                  }}
                >
                  {activeProject.confidentialityNote}
                </p>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.38rem" }}>
                {activeProject.stack.slice(0, 5).map((tech) => (
                  <span key={tech} className="gel-chip" style={{ fontSize: "0.74rem" }}>
                    {tech}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", alignItems: "center" }}>
                <Link
                  href={`/projects/${activeProject.id}`}
                  className="btn-jelly"
                  style={{ padding: "0.56rem 1.05rem", fontSize: "0.86rem" }}
                >
                  <BookOpen size={14} aria-hidden="true" />
                  Case Study
                </Link>

                {activeProject.links.repository && (
                  <a
                    href={activeProject.links.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: "0.54rem 0.95rem", fontSize: "0.86rem" }}
                  >
                    <GitHubIcon size={14} />
                    GitHub
                  </a>
                )}

                {activeProject.links.demo && (
                  <a
                    href={activeProject.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: "0.54rem 0.95rem", fontSize: "0.86rem" }}
                  >
                    Live Site
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Selectable Horizontal Build Strip (All matching projects immediately visible & switchable) */}
        <div className="project-deck-strip" style={{ position: "relative", zIndex: 1 }}>
          {filtered.map((item, idx) => {
            const isSelected = activeProject.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className="gel-surface project-deck-item"
                style={{
                  borderColor: isSelected ? "var(--accent)" : undefined,
                  background: isSelected ? "var(--accent-soft)" : undefined
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                  <span className="font-mono" style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent)" }}>
                    0{idx + 1}
                  </span>
                  <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>
                    {item.stack[0]}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--text-primary)", textAlign: "left" }}>
                  {item.title.split(" — ")[0]}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", textAlign: "left", lineHeight: 1.35 }}>
                  {item.stack.slice(0, 3).join(" · ")}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
