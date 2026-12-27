"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { experienceItems } from "@/content/experience";
import { triggerThreeGelImpulse } from "./ThreeScrollStage";
import { RevealText } from "./RevealText";

export function ExperienceSection() {
  const [filter, setFilter] = useState<"all" | "full-time" | "education">("all");
  const [openStreams, setOpenStreams] = useState<Record<string, boolean>>({
    "Banking Analytics & Risk Intelligence (EWS)": true
  });

  const filtered = experienceItems.filter((item) =>
    filter === "all" ? true : item.type === filter
  );

  const toggleStream = (title: string) => {
    setOpenStreams((prev) => ({ ...prev, [title]: !prev[title] }));
    triggerThreeGelImpulse(0.9, -0.4);
  };

  return (
    <section
      id="experience"
      className="section-pad"
      aria-labelledby="experience-heading"
    >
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
            marginBottom: "2.25rem"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.38rem" }}>
              04 / EXPERIENCE &amp; EDUCATION
            </div>
            <RevealText
              id="experience-heading"
              as="h2"
              text="Production & academic background."
              className="section-heading"
            />
          </div>

          <div className="filter-bar" role="group" aria-label="Filter timeline">
            {(
              [
                { id: "all", label: "All (2)" },
                { id: "full-time", label: "Work (1)" },
                { id: "education", label: "Education (1)" }
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                className="filter-btn"
                aria-pressed={filter === tab.id}
                onClick={() => {
                  setFilter(tab.id);
                  triggerThreeGelImpulse(1.0, -0.4);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {filtered.map((item) => (
            <article
              key={item.id}
              className="timeline-row gel-surface"
              style={{
                padding: "clamp(1.35rem, 3vw, 2.2rem)",
                borderRadius: "28px"
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: "var(--accent)",
                    textTransform: "uppercase"
                  }}
                >
                  {item.type === "full-time" ? "Work Experience" : "Education"}
                </span>
                <div style={{ fontWeight: 700, fontSize: "1.18rem" }}>
                  {item.role}
                </div>
                <div style={{ fontSize: "0.94rem", color: "var(--text-primary)", fontWeight: 500 }}>
                  {item.organization}
                </div>
                <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                  {item.location} · {item.period}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
                <p
                  style={{
                    margin: 0,
                    color: "var(--text-secondary)",
                    fontSize: "0.98rem"
                  }}
                >
                  {item.summary}
                </p>

                {item.confidentialityNote && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.78rem",
                      color: "var(--text-secondary)",
                      fontStyle: "italic"
                    }}
                  >
                    {item.confidentialityNote}
                  </p>
                )}

                {item.workstreams.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                    {item.workstreams.map((ws) => {
                      const isOpen = Boolean(openStreams[ws.title]);
                      return (
                        <div
                          key={ws.title}
                          style={{
                            borderTop: "1px dashed var(--border-strong)",
                            paddingTop: "0.9rem"
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => toggleStream(ws.title)}
                            aria-expanded={isOpen}
                            className="interactive-row"
                            style={{
                              width: "100%",
                              background: "transparent",
                              border: 0,
                              padding: "0.25rem 0",
                              cursor: "pointer",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "0.75rem",
                              textAlign: "left",
                              color: "var(--text-primary)"
                            }}
                          >
                            <h3 style={{ fontSize: "1.05rem", fontWeight: 700 }}>
                              {ws.title}
                            </h3>
                            <ChevronDown
                              size={17}
                              aria-hidden="true"
                              style={{
                                color: "var(--accent)",
                                transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                transition: "transform 240ms ease",
                                flexShrink: 0
                              }}
                            />
                          </button>

                          <div
                            style={{
                              display: "flex",
                              flexWrap: "wrap",
                              gap: "0.32rem",
                              marginTop: "0.45rem"
                            }}
                          >
                            {ws.stack.map((tech) => (
                              <span
                                key={tech}
                                className="gel-chip"
                                style={{ fontSize: "0.73rem", padding: "0.18rem 0.55rem" }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {isOpen && (
                            <ul
                              style={{
                                margin: "0.75rem 0 0",
                                paddingLeft: "1.15rem",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.42rem",
                                color: "var(--text-secondary)",
                                fontSize: "0.9rem"
                              }}
                            >
                              {ws.bullets.map((bullet, bIdx) => (
                                <li key={bIdx}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
