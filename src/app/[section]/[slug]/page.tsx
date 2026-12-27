import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Globe, Lock } from "lucide-react";
import {
  ENABLE_PROFESSIONAL_CASE_STUDY,
  professionalCaseStudy
} from "@/content/professionalCaseStudy";
import { CostTrackerDemo } from "@/components/CostTrackerDemo";
import { GitHubIcon } from "@/components/BrandIcons";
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
      <article className="section-pad">
        <div className="container-shell" style={{ maxWidth: "960px", display: "flex", flexDirection: "column", gap: "2.25rem" }}>
          <div>
            <Link href="/#professional-work" prefetch={false} className="gel-chip" style={{ textDecoration: "none" }}>
              <ArrowLeft size={14} aria-hidden="true" />
              Back to portfolio
            </Link>
          </div>

          <header style={{ borderBottom: "1px solid var(--border-strong)", paddingBottom: "2rem", display: "flex", flexDirection: "column", gap: "0.95rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.55rem" }}>
              <span className="gel-chip font-mono" style={{ fontSize: "0.72rem" }}>
                <Lock size={11} aria-hidden="true" />
                {professionalCaseStudy.visibilityLabel}
              </span>
              <span className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
                {professionalCaseStudy.teamCredit}
              </span>
            </div>

            <h1 style={{ fontSize: "clamp(2rem, 4.2vw, 3.1rem)" }}>
              {professionalCaseStudy.title}
            </h1>

            <p style={{ margin: 0, fontSize: "1.06rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
              {professionalCaseStudy.shortDescription}
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {professionalCaseStudy.stack.map((tech) => (
                <span key={tech} className="gel-chip font-mono" style={{ fontSize: "0.74rem" }}>
                  {tech}
                </span>
              ))}
            </div>
          </header>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <h2 style={{ fontSize: "1.55rem" }}>Why we built it</h2>
            {professionalCaseStudy.whyWeBuiltIt.map((p, i) => (
              <p key={i} style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.98rem", lineHeight: 1.68 }}>
                {p}
              </p>
            ))}
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <h2 style={{ fontSize: "1.55rem" }}>Who uses it</h2>
            <div className="gel-surface" style={{ overflowX: "auto", padding: "0.5rem 1rem" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.9rem" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border-strong)", color: "var(--text-secondary)" }}>
                    <th style={{ padding: "0.7rem 0.6rem" }}>User</th>
                    <th style={{ padding: "0.7rem 0.6rem" }}>Question</th>
                    <th style={{ padding: "0.7rem 0.6rem" }}>What the portal provides</th>
                  </tr>
                </thead>
                <tbody>
                  {professionalCaseStudy.rolesTable.map((row) => (
                    <tr key={row.user} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "0.7rem 0.6rem", fontWeight: 600 }}>{row.user}</td>
                      <td style={{ padding: "0.7rem 0.6rem", color: "var(--text-secondary)" }}>{row.question}</td>
                      <td style={{ padding: "0.7rem 0.6rem", color: "var(--text-secondary)" }}>{row.provides}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--text-secondary)" }}>
              {professionalCaseStudy.rolesNote}
            </p>
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <h2 style={{ fontSize: "1.55rem" }}>What counts as a charge?</h2>
            {professionalCaseStudy.engineeringDecision.map((p, i) => (
              <p key={i} style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.98rem", lineHeight: 1.68 }}>
                {p}
              </p>
            ))}
            <CostTrackerDemo />
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.55rem" }}>Document processing</h2>
            <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.98rem", lineHeight: 1.68 }}>
              {professionalCaseStudy.documentProcessing}
            </p>
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <h2 style={{ fontSize: "1.55rem" }}>Logical architecture</h2>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              This diagram explains responsibilities at a high level. It omits deployment locations, network boundaries and private implementation details.
            </p>
            <div className="gel-surface" style={{ padding: "1.25rem", overflowX: "auto" }}>
              <svg viewBox="0 0 820 340" width="100%" style={{ minWidth: "620px", display: "block" }} role="img" aria-label="Conceptual logical architecture of the internal API platform">
                <defs>
                  <marker id="archArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                </defs>

                {[
                  { x: 20, y: 140, w: 130, h: 48, title: "Internal user" },
                  { x: 185, y: 140, w: 150, h: 48, title: "Portal & access" },
                  { x: 380, y: 36, w: 165, h: 48, title: "Docs & scoped logs" },
                  { x: 380, y: 140, w: 165, h: 48, title: "Playground & routing" },
                  { x: 380, y: 244, w: 165, h: 48, title: "Cache / Adapter / OCR" },
                  { x: 605, y: 36, w: 190, h: 48, title: "Usage & activity records" },
                  { x: 605, y: 140, w: 190, h: 48, title: "Admin cost tracker" },
                  { x: 605, y: 244, w: 190, h: 48, title: "Service health view" }
                ].map((n) => (
                  <g key={n.title}>
                    <rect
                      x={n.x}
                      y={n.y}
                      width={n.w}
                      height={n.h}
                      rx="10"
                      fill="var(--surface)"
                      stroke="var(--border-strong)"
                      strokeWidth="1.5"
                    />
                    <text
                      x={n.x + n.w / 2}
                      y={n.y + n.h / 2 + 5}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="13"
                      fontWeight="600"
                      fontFamily="var(--font-sans), sans-serif"
                    >
                      {n.title}
                    </text>
                  </g>
                ))}

                <path d="M 150 164 L 185 164" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#archArrow)" />
                <path d="M 260 140 L 260 60 L 380 60" fill="none" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#archArrow)" />
                <path d="M 335 164 L 380 164" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#archArrow)" />
                <path d="M 462 188 L 462 244" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#archArrow)" />
                <path d="M 545 60 L 605 60" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#archArrow)" />
                <path d="M 700 84 L 700 140" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#archArrow)" />
                <path d="M 545 268 L 605 268" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#archArrow)" />
                <path d="M 545 256 L 605 170" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#archArrow)" />
              </svg>
            </div>
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
            <h2 style={{ fontSize: "1.55rem" }}>Three paths through the platform</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              {professionalCaseStudy.threePaths.map((path, i) => (
                <div key={path.title} className="gel-surface" style={{ padding: "1.1rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--accent)", fontWeight: 700 }}>
                    0{i + 1}
                  </span>
                  <h3 style={{ fontSize: "1.05rem" }}>{path.title}</h3>
                  <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                    {path.body}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </article>
    );
  }

  if (section !== "projects") {
    notFound();
  }

  const project = projects.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <article className="section-pad">
      <div className="container-shell" style={{ maxWidth: "960px", display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div>
          <Link href="/#personal-projects" prefetch={false} className="gel-chip" style={{ textDecoration: "none" }}>
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Personal projects
          </Link>
        </div>

        <header style={{ borderBottom: "1px solid var(--border-strong)", paddingBottom: "1.75rem", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
          <span className="gel-chip font-mono" style={{ width: "fit-content", fontSize: "0.72rem" }}>
            <Globe size={12} aria-hidden="true" />
            {project.ownershipLabel}
          </span>
          <h1 style={{ fontSize: "clamp(2rem, 4.2vw, 3.1rem)" }}>{project.title}</h1>
          <p style={{ margin: 0, fontSize: "1.05rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
            {project.summary}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {project.stack.map((tech) => (
              <span key={tech} className="gel-chip font-mono" style={{ fontSize: "0.74rem" }}>
                {tech}
              </span>
            ))}
          </div>
          {project.links.repository && (
            <div style={{ paddingTop: "0.25rem" }}>
              <a href={project.links.repository} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <GitHubIcon size={15} />
                <span>Inspect Repository</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          )}
        </header>

        <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <h2 style={{ fontSize: "1.4rem" }}>Architecture &amp; Context</h2>
          <p style={{ margin: 0, color: "var(--text-secondary)", lineHeight: 1.65 }}>{project.context}</p>
          <p style={{ margin: 0, color: "var(--text-primary)", fontWeight: 500 }}>{project.approach}</p>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <h2 style={{ fontSize: "1.4rem" }}>Implementation Highlights</h2>
          <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {project.technicalHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <h2 style={{ fontSize: "1.4rem" }}>Outcomes</h2>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {project.outcomes.map((o) => (
              <li key={o} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)" }}>
                <CheckCircle2 size={15} style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
