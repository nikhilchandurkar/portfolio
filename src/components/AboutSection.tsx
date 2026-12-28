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
        <div className="editorial-grid">
          <div>
            <div className="section-label">About</div>
            <h2 id="about-heading" style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.55rem)", marginBottom: "0.75rem" }}>
              Background &amp; stack
            </h2>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--text-secondary)" }}>
              Readable Python and Django codebases, relational data modeling, and keeping retries, caching, and queues predictable when external services fail.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div className="stack-grid" aria-label="Core stack">
              {stackItems.map((skill) => (
                <div key={skill.id} className="tech-inline-item font-mono" style={{ fontSize: "0.84rem", color: "var(--text-primary)" }}>
                  <TechBrandIcon icon={skill.iconKey} size={16} />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {experienceItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "0.4rem 1rem",
                    paddingTop: "0.85rem",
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
        </div>
      </div>
    </section>
  );
}
