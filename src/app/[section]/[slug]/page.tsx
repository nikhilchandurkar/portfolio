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

const CHITCHAT_MODULES = [
  {
    feature: "WebSocket consumers & room routing",
    path: "django_server/apps/realtime/consumers.py",
    url: "https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/realtime/consumers.py",
    detail: "Handles authenticated WebSocket connections, room membership checks, and real-time message delivery."
  },
  {
    feature: "Message persistence & client_msg_id",
    path: "django_server/apps/messages_app/models.py",
    url: "https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/messages_app/models.py",
    detail: "Stores canonical message rows with client-generated IDs for sequential retry deduplication."
  },
  {
    feature: "Transactional outbox",
    path: "django_server/apps/outbox/models.py",
    url: "https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/outbox/models.py",
    detail: "Captures durable delivery events alongside database writes for asynchronous worker dispatch."
  }
];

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
        <div className="container-shell" style={{ display: "flex", flexDirection: "column", gap: "2.5rem", maxWidth: "860px" }}>
          <div>
            <Link href="/#work" prefetch={false} className="inline-link" style={{ textDecoration: "none" }}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back</span>
            </Link>
          </div>

          <header style={{ borderBottom: "1px solid var(--border)", paddingBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <div className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
              Backend Developer · Kalolytic Solutions · {professionalCaseStudy.teamCredit} · {professionalCaseStudy.visibilityLabel}
            </div>
            <h1 style={{ fontSize: "clamp(1.75rem, 3.8vw, 2.35rem)" }}>
              {professionalCaseStudy.title}
            </h1>
            <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "68ch" }}>
              {professionalCaseStudy.shortDescription}
            </p>
            <div className="tech-inline-list">
              {professionalCaseStudy.stack.map((tech) => (
                <span key={tech} className="tech-inline-item font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </header>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Why we built it</h2>
            {professionalCaseStudy.whyWeBuiltIt.map((p, i) => (
              <p key={i} style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "70ch" }}>
                {p}
              </p>
            ))}
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Logical architecture</h2>
            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-secondary)", maxWidth: "70ch" }}>
              High-level request, routing, and accounting responsibilities. Deployment locations, network boundaries, and internal endpoints are omitted.
            </p>

            <div className="rule-callout" style={{ display: "flex", flexDirection: "column", gap: "0.9rem", paddingBlock: "0.25rem" }}>
              <div>
                <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)", marginBottom: "0.2rem" }}>
                  01 · Portal &amp; Access Checks
                </div>
                <div className="flow-track">
                  <span className="flow-node">Internal user</span>
                  <span className="flow-arrow" aria-hidden="true">→</span>
                  <span className="flow-node">Portal &amp; RBAC</span>
                  <span className="flow-arrow" aria-hidden="true">→</span>
                  <span className="flow-node">Scoped Docs &amp; History / Authorized Playground</span>
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)", marginBottom: "0.2rem" }}>
                  02 · Validation, Routing &amp; Execution
                </div>
                <div className="flow-track">
                  <span className="flow-node">Request validation</span>
                  <span className="flow-arrow" aria-hidden="true">→</span>
                  <span className="flow-node">Test response | Cache | Provider adapter | Document queue → GPU OCR workers</span>
                </div>
              </div>

              <div>
                <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)", marginBottom: "0.2rem" }}>
                  03 · Usage, Billing &amp; Service Health
                </div>
                <div className="flow-track">
                  <span className="flow-node">Request outcome</span>
                  <span className="flow-arrow" aria-hidden="true">→</span>
                  <span className="flow-node">Usage records + Provider/client pricing</span>
                  <span className="flow-arrow" aria-hidden="true">→</span>
                  <span className="flow-node">Admin cost tracker &amp; Service health view</span>
                </div>
              </div>
            </div>
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Three paths through the platform</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem" }}>
              {professionalCaseStudy.threePaths.map((item) => (
                <div key={item.title} style={{ borderTop: "1px solid var(--border)", paddingTop: "0.75rem" }}>
                  <h3 style={{ fontSize: "0.98rem", marginBottom: "0.4rem" }}>{item.title}</h3>
                  <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Who uses it</h2>
            <div style={{ overflowX: "auto" }}>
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
              <p key={i} style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "70ch" }}>
                {p}
              </p>
            ))}
          </section>

          <section style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <h2 style={{ fontSize: "1.25rem" }}>Document processing</h2>
            <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "70ch" }}>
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
      <div className="container-shell" style={{ display: "flex", flexDirection: "column", gap: "2.25rem", maxWidth: "860px" }}>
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
          <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "68ch" }}>{project.summary}</p>
          <div className="tech-inline-list">
            {project.stack.map((tech) => (
              <span key={tech} className="tech-inline-item font-mono">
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

        <section style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          <h2 style={{ fontSize: "1.2rem" }}>Feature-based architecture</h2>
          <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "70ch" }}>{project.context}</p>
          <p style={{ margin: 0, color: "var(--text-primary)", maxWidth: "70ch" }}>{project.approach}</p>

          <div className="rule-callout" style={{ marginTop: "0.35rem" }}>
            <div className="flow-track">
              <span className="flow-node">Client (WebSocket / REST)</span>
              <span className="flow-arrow" aria-hidden="true">→</span>
              <span className="flow-node">Daphne ASGI + JWT Auth</span>
              <span className="flow-arrow" aria-hidden="true">→</span>
              <span className="flow-node">Channels Consumer</span>
              <span className="flow-arrow" aria-hidden="true">→</span>
              <span className="flow-node">MySQL (client_msg_id) + Outbox</span>
              <span className="flow-arrow" aria-hidden="true">→</span>
              <span className="flow-node">Redis Streams + Celery</span>
            </div>
          </div>
        </section>

        {project.id === "realtime-chat-app" && (
          <section style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <h2 style={{ fontSize: "1.2rem" }}>Repository modules</h2>
            <div>
              {CHITCHAT_MODULES.map((mod) => (
                <a
                  key={mod.path}
                  href={mod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="writing-row"
                >
                  <div>
                    <div style={{ fontSize: "0.95rem", fontWeight: 600 }}>{mod.feature}</div>
                    <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>
                      {mod.detail}
                    </div>
                  </div>
                  <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)", flexShrink: 0, display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                    <span>{mod.path}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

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
