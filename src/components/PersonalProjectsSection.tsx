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
        <h2 id="projects-heading" style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.65rem)", marginBottom: "2.25rem" }}>
          Selected builds
        </h2>

        {chitchat && (
          <article className="showcase-split" style={{ marginBottom: "3rem" }}>
            {chitchat.image && (
              <div className="showcase-media" style={{ aspectRatio: "16 / 10" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={chitchat.image}
                  alt={chitchat.imageAlt ?? chitchat.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
                />
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem" }}>
                <h3 style={{ fontSize: "1.22rem" }}>{chitchat.title}</h3>
                <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                  Open source
                </span>
              </div>

              <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                {chitchat.summary}
              </p>

              <div className="tech-inline-list" style={{ paddingTop: "0.2rem" }}>
                {chitchat.stack.map((tech) => {
                  const iconKey = matchTechIconKey(tech);
                  return (
                    <span key={tech} className="tech-inline-item font-mono">
                      {iconKey && <TechBrandIcon icon={iconKey} size={14} />}
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", paddingTop: "0.35rem" }}>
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

        <article
          style={{
            paddingTop: "1.75rem",
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: "0.75rem 2rem"
          }}
        >
          <div style={{ flex: "1 1 420px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.85rem", marginBottom: "0.35rem" }}>
              <h3 style={{ fontSize: "1.08rem" }}>Portfolio</h3>
              <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                Next.js · TypeScript
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--text-secondary)", maxWidth: "56ch" }}>
              This personal site, built as a static Next.js export with TypeScript and clean Light/Dark support.
            </p>
          </div>

          <a
            href="https://github.com/nikhilchandurkar/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            <span>Source on GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
