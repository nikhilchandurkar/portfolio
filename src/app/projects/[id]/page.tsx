import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  Globe
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { ProjectPreviewFrame } from "@/components/ProjectPreviewFrame";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";

const visibleProjects = projects.filter((p) => p.visibility !== "sanitized");

export function generateStaticParams() {
  return visibleProjects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = visibleProjects.find((p) => p.id === id);
  if (!project) {
    return { title: `Project Not Found — ${profile.displayName}` };
  }
  return {
    title: `${project.title} — ${profile.displayName}`,
    description: project.summary
  };
}

export default async function ProjectCaseStudyPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = visibleProjects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = visibleProjects[index];
  const prevProject = visibleProjects[(index - 1 + visibleProjects.length) % visibleProjects.length];
  const nextProject = visibleProjects[(index + 1) % visibleProjects.length];

  return (
    <article className="section-pad">
      <div className="container-shell" style={{ maxWidth: "960px" }}>
        <div style={{ marginBottom: "2rem" }}>
          <Link
            href="/#projects"
            className="gel-chip"
            style={{
              textDecoration: "none",
              color: "var(--text-primary)",
              fontWeight: 600
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
        </div>

        {/* Open editorial case study header */}
        <header
          style={{
            paddingBottom: "clamp(1.75rem, 4vw, 2.75rem)",
            borderBottom: "1.5px solid var(--border-strong)",
            display: "flex",
            flexDirection: "column",
            gap: "1.15rem"
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.45rem"
            }}
          >
            <span
              className="gel-chip"
              style={{
                color:
                  project.visibility === "sanitized"
                    ? "var(--text-secondary)"
                    : "var(--accent)",
                background:
                  project.visibility === "sanitized"
                    ? "var(--surface-muted)"
                    : "var(--accent-soft)"
              }}
            >
              {project.visibility === "sanitized" ? (
                <Lock size={12} aria-hidden="true" />
              ) : (
                <Globe size={12} aria-hidden="true" />
              )}
              {project.ownershipLabel}
            </span>
            {project.category.map((cat) => (
              <span key={cat} className="gel-chip">
                {cat}
              </span>
            ))}
          </div>

          <h1
            style={{
              fontSize: "clamp(2rem, 4.2vw, 3.1rem)",
              fontWeight: 700,
              lineHeight: 1.08
            }}
          >
            {project.title}
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: "1.08rem",
              color: "var(--accent)",
              fontWeight: 500
            }}
          >
            {project.tagline}
          </p>

          <p
            style={{
              margin: 0,
              color: "var(--text-secondary)",
              fontSize: "1.02rem",
              maxWidth: "66ch"
            }}
          >
            {project.summary}
          </p>

          {project.confidentialityNote && (
            <p
              style={{
                margin: 0,
                fontSize: "0.82rem",
                color: "var(--text-secondary)",
                fontStyle: "italic"
              }}
            >
              {project.confidentialityNote}
            </p>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.38rem" }}>
            {project.stack.map((tech) => (
              <span key={tech} className="gel-chip">
                {tech}
              </span>
            ))}
          </div>

          {(project.links.repository || project.links.demo) && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", paddingTop: "0.25rem" }}>
              {project.links.repository && (
                <a
                  href={project.links.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <GitHubIcon size={16} />
                  Inspect Repository
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  Open Live Demo
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          <div style={{ paddingTop: "0.6rem" }}>
            <ProjectPreviewFrame project={project} tall />
          </div>
        </header>

        {/* Open hairline-divided editorial body sections */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <section
            style={{
              paddingBlock: "clamp(1.75rem, 3.5vw, 2.5rem)",
              borderBottom: "1px solid var(--border)"
            }}
          >
            <div className="timeline-row">
              <div>
                <div className="section-eyebrow">01 · Context</div>
                <h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>
                  Context &amp; Role
                </h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.98rem" }}>
                  {project.context}
                </p>
                <p style={{ margin: 0, color: "var(--text-primary)", fontWeight: 600 }}>
                  {project.role}
                </p>
              </div>
            </div>
          </section>

          <section
            style={{
              paddingBlock: "clamp(1.75rem, 3.5vw, 2.5rem)",
              borderBottom: "1px solid var(--border)"
            }}
          >
            <div className="two-col-grid" style={{ gap: "clamp(1.75rem, 4vw, 3.25rem)" }}>
              <div>
                <div className="section-eyebrow">02 · Constraints</div>
                <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                  Key Constraints
                </h2>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "1.15rem",
                    color: "var(--text-secondary)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem"
                  }}
                >
                  {project.constraints.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="section-eyebrow">03 · Architecture</div>
                <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                  Approach
                </h2>
                <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.97rem" }}>
                  {project.approach}
                </p>
              </div>
            </div>
          </section>

          <section
            style={{
              paddingBlock: "clamp(1.75rem, 3.5vw, 2.5rem)",
              borderBottom: "1px solid var(--border)"
            }}
          >
            <div className="timeline-row">
              <div>
                <div className="section-eyebrow">04 · Build</div>
                <h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>
                  Implementation
                </h2>
              </div>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: "1.15rem",
                  color: "var(--text-secondary)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.55rem"
                }}
              >
                {project.technicalHighlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section
            style={{
              paddingBlock: "clamp(1.75rem, 3.5vw, 2.5rem)",
              borderBottom: "1.5px solid var(--border-strong)"
            }}
          >
            <div className="two-col-grid" style={{ gap: "clamp(1.75rem, 4vw, 3.25rem)" }}>
              <div>
                <div className="section-eyebrow">05 · Decisions</div>
                <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                  Engineering Trade-offs
                </h2>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: "1.15rem",
                    color: "var(--text-secondary)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem"
                  }}
                >
                  {project.engineeringDecisions.map((d, idx) => (
                    <li key={idx}>{d}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="section-eyebrow">06 · Results</div>
                <h2 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "0.75rem" }}>
                  Outcomes
                </h2>
                <ul
                  style={{
                    margin: 0,
                    padding: 0,
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.6rem"
                  }}
                >
                  {project.outcomes.map((o, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.5rem"
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        aria-hidden="true"
                        style={{
                          color: "var(--accent)",
                          marginTop: "0.22rem",
                          flexShrink: 0
                        }}
                      />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <nav
          aria-label="Case study pagination"
          style={{
            marginTop: "2.25rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "0.85rem"
          }}
        >
          <Link href={`/projects/${prevProject.id}`} className="btn-secondary">
            <ArrowLeft size={15} aria-hidden="true" />
            {prevProject.title}
          </Link>
          <Link href={`/projects/${nextProject.id}`} className="btn-secondary">
            {nextProject.title}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </article>
  );
}
