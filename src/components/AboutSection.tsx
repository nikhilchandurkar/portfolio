import React from "react";
import { experienceItems } from "@/content/experience";
import { coreSkills } from "@/content/skills";
import { TechBrandIcon } from "./TechIcons";

const STACK_DISPLAY_IDS = [
  "python",
  "django",
  "drf",
  "postgresql",
  "mysql",
  "redis",
  "celery",
  "docker"
];

export function AboutSection() {
  const stackItems = coreSkills.filter((s) => STACK_DISPLAY_IDS.includes(s.id));

  return (
    <section id="about" className="section-block" aria-labelledby="about-heading">
      <div className="container-shell">
        <div className="section-label">About</div>
        <h2 id="about-heading" style={{ fontSize: "1.25rem", marginBottom: "0.9rem" }}>
          Background &amp; stack
        </h2>

        <p style={{ margin: "0 0 1.4rem", fontSize: "0.96rem", color: "var(--text-secondary)", maxWidth: "62ch" }}>
          I focus on readable Python and Django codebases, relational data modeling, and keeping retries, caching, and background queues predictable when external services fail.
        </p>

        {/* Core Stack with clean brand logos */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "1.75rem" }}>
          {stackItems.map((skill) => (
            <span key={skill.id} className="chip font-mono">
              <TechBrandIcon icon={skill.iconKey} size={15} />
              <span>{skill.name}</span>
            </span>
          ))}
        </div>

        {/* Concise Timeline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          {experienceItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                gap: "0.4rem 1rem",
                paddingTop: "0.75rem",
                borderTop: "1px solid var(--border)"
              }}
            >
              <div>
                <div style={{ fontSize: "0.95rem", fontWeight: 600 }}>{item.role}</div>
                <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                  {item.organization} · {item.location}
                </div>
              </div>
              <div className="font-mono" style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                {item.period}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
