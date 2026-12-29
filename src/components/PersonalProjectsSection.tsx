"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Layers, Monitor, Smartphone } from "lucide-react";
import { projects } from "@/content/projects";

type ProjectFilter = "all" | "freelance" | "backend";

const MOBILE_SCREENSHOTS: Record<string, string> = {
  "asha-infinity-global": "/projects/asha-infinity-mobile.png",
  "graceville-freelance": "/projects/graceville-mobile.png",
  "vandil-cloths-freelance": "/projects/vandil-cloths-mobile.png",
  "oroshine-healthcare": "/projects/oroshine-mobile.png"
};

const FILTER_OPTIONS: { id: ProjectFilter; label: string }[] = [
  { id: "all", label: "All (6)" },
  { id: "freelance", label: "Client Websites" },
  { id: "backend", label: "Backend & AI" }
];

export function PersonalProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(projects[0].id);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");

  const visibleProjects = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "freelance") return project.category.includes("Freelance & Web");
    if (filter === "backend") {
      return (
        project.category.includes("Backend & APIs") ||
        project.category.includes("Python / Django") ||
        project.category.includes("AI / OCR")
      );
    }
    return true;
  });

  const activeProject =
    visibleProjects.find((p) => p.id === selectedId) ?? visibleProjects[0] ?? projects[0];

  const mobileImg = MOBILE_SCREENSHOTS[activeProject.id];
  const activeImg =
    viewport === "mobile" && mobileImg ? mobileImg : activeProject.image;

  return (
    <section id="projects" className="pane-section" aria-labelledby="projects-heading">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "0.85rem",
          marginBottom: "1.25rem"
        }}
      >
        <div>
          <div className="section-label">
            <Layers size={12} aria-hidden="true" />
            <span>Work &amp; Projects</span>
          </div>
          <h2 id="projects-heading" style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.65rem)" }}>
            Live client sites &amp; backend systems
          </h2>
        </div>

        <div className="pill-tabs" role="tablist" aria-label="Filter projects by category">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={filter === opt.id}
              onClick={() => setFilter(opt.id)}
              className="pill-tab"
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Unified Active Project Stage (Real Desktop + Real Mobile Screenshots) */}
      <div className="preview-theatre" style={{ marginBottom: "1.35rem" }}>
        <div className="preview-toolbar">
          <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
            <span style={{ fontWeight: 600, fontSize: "0.88rem" }}>{activeProject.title}</span>
            <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
              {activeProject.ownershipLabel}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            {activeProject.image && mobileImg && (
              <>
                <button
                  type="button"
                  onClick={() => setViewport("desktop")}
                  className="icon-btn"
                  aria-label="Desktop screenshot"
                  title="Desktop (1440×900)"
                  style={{
                    borderColor: viewport === "desktop" ? "var(--signal)" : undefined,
                    color: viewport === "desktop" ? "var(--signal)" : undefined
                  }}
                >
                  <Monitor size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport("mobile")}
                  className="icon-btn"
                  aria-label="Mobile screenshot"
                  title="Mobile (390×844)"
                  style={{
                    borderColor: viewport === "mobile" ? "var(--signal)" : undefined,
                    color: viewport === "mobile" ? "var(--signal)" : undefined
                  }}
                >
                  <Smartphone size={13} aria-hidden="true" />
                </button>
              </>
            )}

            {activeProject.links.demo && (
              <a
                href={activeProject.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-signal font-mono"
                style={{ padding: "0.28rem 0.7rem", fontSize: "0.73rem" }}
              >
                <span>Open Live</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {activeImg ? (
          <div className="preview-stage">
            <div className={`preview-viewport ${viewport === "mobile" && mobileImg ? "is-mobile" : ""}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={activeImg}
                src={activeImg}
                alt={`${activeProject.title} ${viewport} view`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top center",
                  display: "block"
                }}
              />
            </div>
          </div>
        ) : (
          <div style={{ padding: "1.5rem", background: "var(--page-bg)", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
            {activeProject.summary}
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.5rem 1rem",
            padding: "0.65rem 0.95rem",
            borderTop: "1px solid var(--border)",
            background: "var(--surface)",
            fontSize: "0.8rem"
          }}
        >
          <span style={{ color: "var(--text-secondary)" }}>{activeProject.tagline}</span>
          <div style={{ display: "flex", gap: "0.9rem", flexShrink: 0 }}>
            {activeProject.links.repository && (
              <a
                href={activeProject.links.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link font-mono"
                style={{ fontSize: "0.75rem" }}
              >
                <span>GitHub</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            )}
            <Link href={`/projects/${activeProject.id}`} prefetch={false} className="inline-link font-mono" style={{ fontSize: "0.75rem" }}>
              <span>Specs</span>
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Single-Source Project Selector Rows (Zero Duplication) */}
      <div className="project-list" role="listbox" aria-label="Select project to preview">
        {visibleProjects.map((project) => {
          const isSelected = project.id === activeProject.id;
          return (
            <button
              key={project.id}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => {
                setSelectedId(project.id);
                if (!MOBILE_SCREENSHOTS[project.id]) setViewport("desktop");
              }}
              className="project-row"
              style={{
                width: "100%",
                textAlign: "left",
                cursor: "pointer",
                background: isSelected ? "var(--surface-hover)" : "transparent",
                borderColor: isSelected ? "var(--signal)" : "transparent",
                gridTemplateColumns: "minmax(0, 1fr) auto",
                alignItems: "center",
                padding: "0.75rem 0.95rem"
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem" }}>
                  <span
                    className="project-row-title"
                    style={{
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      color: isSelected ? "var(--signal)" : "var(--text-primary)"
                    }}
                  >
                    {project.title}
                  </span>
                  <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                    {project.ownershipLabel}
                  </span>
                </div>
                <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                  {project.stack.slice(0, 4).join(" · ")}
                </span>
              </div>

              <span className="font-mono" style={{ fontSize: "0.74rem", color: isSelected ? "var(--signal)" : "var(--text-secondary)" }}>
                {isSelected ? "Viewing" : "Inspect →"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
