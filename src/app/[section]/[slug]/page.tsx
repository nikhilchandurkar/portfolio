import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import {
  ENABLE_PROFESSIONAL_CASE_STUDY,
  professionalCaseStudy
} from "@/content/professionalCaseStudy";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";

export function generateStaticParams() {
  const params = projects
    .filter((p) => p.visibility !== "sanitized")
    .map((p) => ({ section: "projects", slug: p.id }));

  if (ENABLE_PROFESSIONAL_CASE_STUDY) {
    params.push({ section: "work", slug: professionalCaseStudy.slug });
  }
  return params;
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ section: string; slug: string }>;
}): Promise<Metadata> {
  const { section, slug } = await params;

  if (section === "work" && ENABLE_PROFESSIONAL_CASE_STUDY && slug === professionalCaseStudy.slug) {
    return {
      title: `${professionalCaseStudy.title} — ${profile.displayName}`,
      description: professionalCaseStudy.shortDescription
    };
  }

  if (section === "projects") {
    const project = projects.find((p) => p.id === slug);
    if (project) {
      return {
        title: `${project.title} — ${profile.displayName}`,
        description: project.summary
      };
    }
  }

  return { title: `Not Found — ${profile.displayName}` };
}

export default async function CaseStudyRoute({
  params
}: {
  params: Promise<{ section: string; slug: string }>;
}) {
  const { section, slug } = await params;

  if (section === "work") {
    if (!ENABLE_PROFESSIONAL_CASE_STUDY || slug !== professionalCaseStudy.slug) {
      notFound();
    }

    return (
      <article style={{ paddingBlock: "clamp(2.5rem, 5vw, 4rem)" }}>
        <div className="container-shell" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div>
            <Link href="/#work" prefetch={false} className="inline-link" style={{ textDecoration: "none" }}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back</span>
            </Link>
          </div>

          <header style={{ borderBottom: "1px solid var(--border)", paddingBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
              {professionalCaseStudy.teamCredit} · {professionalCaseStudy.visibilityLabel}
            </div>
            <h1 style={{ fontSize: "clamp(1.75rem, 3.8vw, 2.35rem)" }}>
              {professionalCaseStudy.title}
            </h1>
            <p style={{ margin: 0, color: "var(--text-secondary)" }}>
              {professionalCaseStudy.shortDescription}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {professionalCaseStudy.stack.map((tech) => (
                <span key={tech} className="chip font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </header>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Why we built it</h2>
            {professionalCaseStudy.whyWeBuiltIt.map((p, i) => (
              <p key={i} style={{ margin: 0, color: "var(--text-secondary)" }}>
                {p}
              </p>
            ))}
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Who uses it</h2>
            <div className="card-surface" style={{ overflowX: "auto", padding: "0.4rem 0.9rem" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.88rem" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border-strong)", color: "var(--text-secondary)" }}>
                    <th style={{ padding: "0.6rem 0.5rem" }}>User</th>
                    <th style={{ padding: "0.6rem 0.5rem" }}>Question</th>
                    <th style={{ padding: "0.6rem 0.5rem" }}>What the portal provides</th>
                  </tr>
                </thead>
                <tbody>
                  {professionalCaseStudy.rolesTable.map((row) => (
                    <tr key={row.user} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "0.6rem 0.5rem", fontWeight: 600 }}>{row.user}</td>
                      <td style={{ padding: "0.6rem 0.5rem", color: "var(--text-secondary)" }}>{row.question}</td>
                      <td style={{ padding: "0.6rem 0.5rem", color: "var(--text-secondary)" }}>{row.provides}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--text-secondary)" }}>
              {professionalCaseStudy.rolesNote}
            </p>
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>What counts as a charge?</h2>
            {professionalCaseStudy.engineeringDecision.map((p, i) => (
              <p key={i} style={{ margin: 0, color: "var(--text-secondary)" }}>
                {p}
              </p>
            ))}
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Document processing</h2>
            <p style={{ margin: 0, color: "var(--text-secondary)" }}>
              {professionalCaseStudy.documentProcessing}
            </p>
          </section>
        </div>
      </article>
    );
  }

  if (section !== "projects") notFound();

  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <article style={{ paddingBlock: "clamp(2.5rem, 5vw, 4rem)" }}>
      <div className="container-shell" style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
        <div>
          <Link href="/#projects" prefetch={false} className="inline-link" style={{ textDecoration: "none" }}>
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back</span>
          </Link>
        </div>

        <header style={{ borderBottom: "1px solid var(--border)", paddingBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <span className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
            {project.ownershipLabel}
          </span>
          <h1 style={{ fontSize: "clamp(1.75rem, 3.8vw, 2.35rem)" }}>{project.title}</h1>
          <p style={{ margin: 0, color: "var(--text-secondary)" }}>{project.summary}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {project.stack.map((tech) => (
              <span key={tech} className="chip font-mono">
                {tech}
              </span>
            ))}
          </div>
          {project.links.repository && (
            <div style={{ paddingTop: "0.25rem" }}>
              <a href={project.links.repository} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <span>View on GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          )}
        </header>

        <section style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <h2 style={{ fontSize: "1.2rem" }}>Architecture &amp; Context</h2>
          <p style={{ margin: 0, color: "var(--text-secondary)" }}>{project.context}</p>
          <p style={{ margin: 0, color: "var(--text-primary)" }}>{project.approach}</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <h2 style={{ fontSize: "1.2rem" }}>Implementation</h2>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            {project.technicalHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <h2 style={{ fontSize: "1.2rem" }}>Outcomes</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            {project.outcomes.map((o) => (
              <li key={o} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)" }}>
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
