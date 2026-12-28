import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { TechBrandIcon, matchTechIconKey } from "./TechIcons";

export function PersonalProjectsSection() {
  const chitchat = projects.find((p) => p.id === "realtime-chat-app");

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <div className="container-shell">
        <div className="section-label">Projects</div>
        <h2 id="projects-heading" style={{ fontSize: "1.25rem", marginBottom: "1.35rem" }}>
          Personal work
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {chitchat && (
            <article className="card-surface" style={{ overflow: "hidden" }}>
              {chitchat.image && (
                <div style={{ borderBottom: "1px solid var(--border)", background: "var(--surface)", aspectRatio: "16 / 9", overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={chitchat.image}
                    alt={chitchat.imageAlt ?? chitchat.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
                  />
                </div>
              )}

              <div style={{ padding: "1.15rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem" }}>
                  <h3 style={{ fontSize: "1.12rem" }}>{chitchat.title}</h3>
                  <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                    Open source
                  </span>
                </div>

                <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--text-secondary)" }}>
                  {chitchat.summary}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {chitchat.stack.map((tech) => {
                    const iconKey = matchTechIconKey(tech);
                    return (
                      <span key={tech} className="chip font-mono">
                        {iconKey && <TechBrandIcon icon={iconKey} size={14} />}
                        <span>{tech}</span>
                      </span>
                    );
                  })}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", paddingTop: "0.25rem" }}>
                  <Link href={`/projects/${chitchat.id}`} prefetch={false} className="inline-link">
                    <span>Case study</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  {chitchat.links.repository && (
                    <a
                      href={chitchat.links.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          <article className="card-surface" style={{ padding: "1.15rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem" }}>
              <h3 style={{ fontSize: "1.06rem" }}>Portfolio</h3>
              <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                Next.js · TypeScript
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--text-secondary)" }}>
              This personal site, built as a static Next.js export with TypeScript and clean Light/Dark support.
            </p>
            <div>
              <a
                href="https://github.com/nikhilchandurkar/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                <span>Source on GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
