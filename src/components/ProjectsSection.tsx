"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Layers, Sparkles } from "lucide-react";
import { projects } from "@/content/projects";
import type { ProjectCategory } from "@/content/types";
import { GitHubIcon } from "./BrandIcons";
import { ProjectPreviewFrame } from "./ProjectPreviewFrame";
import { RevealText } from "./RevealText";
import { TechBrandIcon, matchTechIconKey } from "./TechIcons";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Backend & APIs",
  "Python / Django",
  "AI / OCR",
  "Freelance & Web"
];

/**
 * Designer-grade Project Showcase:
 * 1) Clean visual bento grid where every project is scannable at a glance (no text walls).
 * 2) Clicking any card updates the interactive live preview stage smoothly.
 */
export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedId, setSelectedId] = useState<string>("realtime-chat-app");

  const filtered = useMemo(() => {
    const clientAndPublic = projects.filter((p) => p.id !== "plant-disease-classifier");
    if (selectedCategory === "All") return clientAndPublic;
    return clientAndPublic.filter((p) => p.category.includes(selectedCategory));
  }, [selectedCategory]);

  const activeProject =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? projects[0];

  const countFor = (cat: "All" | ProjectCategory) => {
    const clientAndPublic = projects.filter((p) => p.id !== "plant-disease-classifier");
    if (cat === "All") return clientAndPublic.length;
    return clientAndPublic.filter((p) => p.category.includes(cat)).length;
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
            marginBottom: "1.6rem"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.35rem" }}>
              01 / SELECTED WORK
            </div>
            <RevealText
              id="projects-heading"
              as="h2"
              text="Systems & shipped products."
              className="section-heading"
            />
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

        {/* Interactive Stage: Visual Preview + Minimal High-Signal Details */}
        <div
          key={activeProject.id}
          className="project-spotlight-grid spotlight-enter"
          style={{
            position: "relative",
            zIndex: 1,
            marginBottom: "1.75rem",
            padding: "clamp(1rem, 2.2vw, 1.5rem)",
            borderRadius: "24px",
            border: "1px solid var(--border)",
            background: "var(--surface)",
            boxShadow: "0 18px 42px -18px rgba(15, 23, 42, 0.14)"
          }}
        >
          <div>
            <ProjectPreviewFrame project={activeProject} tall />
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "1rem",
              padding: "0.2rem 0"
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                <span
                  className="gel-chip font-mono"
                  style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent)" }}
                >
                  <Sparkles size={12} aria-hidden="true" />
                  {activeProject.visibility === "sanitized" ? "Production" : "Live / Public"}
                </span>
                <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
                  {activeProject.ownershipLabel}
                </span>
              </div>

              <h3 style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.7rem)", fontWeight: 700, margin: 0 }}>
                {activeProject.title}
              </h3>

              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.55 }}>
                {activeProject.tagline}
              </p>

              {activeProject.outcomes[0] && (
                <div
                  style={{
                    marginTop: "0.2rem",
                    padding: "0.65rem 0.85rem",
                    borderRadius: "14px",
                    background: "var(--accent-soft)",
                    border: "1px solid var(--border)",
                    fontSize: "0.84rem",
                    color: "var(--text-primary)",
                    fontWeight: 500
                  }}
                >
                  {activeProject.outcomes[0]}
                </div>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.38rem" }}>
                {activeProject.stack.slice(0, 5).map((tech) => {
                  const iconKey = matchTechIconKey(tech);
                  return (
                    <span key={tech} className="gel-chip" style={{ fontSize: "0.74rem" }}>
                      {iconKey && <TechBrandIcon icon={iconKey} size={15} />}
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", alignItems: "center" }}>
                <Link
                  href={`/projects/${activeProject.id}`}
                  className="btn-jelly"
                  style={{ padding: "0.54rem 1.05rem", fontSize: "0.85rem" }}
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
                    style={{ padding: "0.52rem 0.92rem", fontSize: "0.85rem" }}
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
                    style={{ padding: "0.52rem 0.92rem", fontSize: "0.85rem" }}
                  >
                    Live Site
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Visual Bento Grid — All matching projects scannable side-by-side */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "0.9rem"
          }}
        >
          {filtered.map((item, idx) => {
            const isSelected = activeProject.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-pressed={isSelected}
                className="gel-surface"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "0.65rem",
                  padding: "1.05rem 1.15rem",
                  borderRadius: "20px",
                  textAlign: "left",
                  cursor: "pointer",
                  borderColor: isSelected ? "var(--accent)" : undefined,
                  background: isSelected ? "var(--accent-soft)" : undefined,
                  transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease, background-color 180ms ease"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                  <span className="font-mono" style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--accent)" }}>
                    0{idx + 1} · {item.stack[0]}
                  </span>
                  <Layers size={14} style={{ color: isSelected ? "var(--accent)" : "var(--text-secondary)" }} aria-hidden="true" />
                </div>

                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "var(--text-primary)", marginBottom: "0.25rem" }}>
                    {item.title.split(" — ")[0]}
                  </div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.4,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    }}
                  >
                    {item.tagline}
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginTop: "0.15rem" }}>
                  {item.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono"
                      style={{
                        fontSize: "0.68rem",
                        padding: "0.18rem 0.48rem",
                        borderRadius: "9999px",
                        background: "var(--surface-muted)",
                        color: "var(--text-secondary)"
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
