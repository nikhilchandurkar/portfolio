"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";
import { coreSkills } from "@/content/skills";
import type { CoreSkillItem } from "@/content/types";
import { TechBrandIcon } from "./TechIcons";
import { triggerThreeGelImpulse } from "./ThreeScrollStage";

const CATEGORIES: ("All" | CoreSkillItem["category"])[] = [
  "All",
  "Backend & APIs",
  "Data & Queues",
  "AI & Document",
  "Infra & Web"
];

const STACK_TRACES: Record<string, [string, string, string]> = {
  python: ["ASGI / WSGI Entry", "Typed Service Logic", "200 OK"],
  django: ["Middleware Gate", "Prefetched ORM", "Rendered"],
  drf: ["Gateway POST", "Provider Failover", "Canonical JSON"],
  fastapi: ["Async Route", "Schema Validation", "Streamed"],
  websockets: ["WS Frame In", "Redis Stream Pub", "Broadcast"],
  postgresql: ["Prepared Plan", "Atomic Row Lock", "Committed"],
  mysql: ["Pooled Conn", "B-Tree Index Seek", "Returned"],
  redis: ["GET hot:key", "In-Memory Lookup", "Cache HIT"],
  celery: ["Broker Queue", "Worker Pick-Up", "Async Done"],
  mongodb: ["Doc Payload", "Primary Ack", "Replicated"],
  paddleocr: ["Page Split", "Parallel OCR Pool", "Structured JSON"],
  pytorch: ["Tensor Resize", "ResNet50 Pass", "Predicted"],
  docker: ["Container Build", "Health Probe OK", "Rolling Live"],
  "github-actions": ["Commit Trigger", "Tests + Security", "Artifact Ready"],
  linux: ["Nginx Upstream", "Worker Pool", "Steady Uptime"],
  react: ["UI Action", "Optimistic Sync", "Live Frame"]
};

/**
 * Interactive Portfolio Tech Stack Logo Wall + Live Request Trace Inspector:
 * Displays recognizable full-color brand logos in a clean visual showcase grid
 * rather than a text-heavy resume skills list.
 */
export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | CoreSkillItem["category"]>("All");
  const [selectedId, setSelectedId] = useState<string>("drf");
  const [hasClickedSkill, setHasClickedSkill] = useState(false);
  const [traceHop, setTraceHop] = useState<number>(2);
  const traceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (traceTimerRef.current !== null) {
        window.clearInterval(traceTimerRef.current);
      }
    };
  }, []);

  const runTraceAnimation = () => {
    if (traceTimerRef.current !== null) {
      window.clearInterval(traceTimerRef.current);
    }
    setTraceHop(0);
    triggerThreeGelImpulse(0.45, -0.5, "curious");
    let step = 0;
    traceTimerRef.current = window.setInterval(() => {
      step += 1;
      setTraceHop(step);
      if (step >= 2 && traceTimerRef.current !== null) {
        window.clearInterval(traceTimerRef.current);
        traceTimerRef.current = null;
      }
    }, 220);
  };

  const visibleSkills =
    selectedCategory === "All"
      ? coreSkills
      : coreSkills.filter((s) => s.category === selectedCategory);

  const activeSkill =
    coreSkills.find((s) => s.id === selectedId) ?? visibleSkills[0] ?? coreSkills[0];
  const activeTrace = STACK_TRACES[activeSkill.id] ?? ["Client Input", "Worker Step", "200 OK"];

  return (
    <section id="skills" className="section-pad" aria-labelledby="skills-heading">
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
            marginBottom: "1.4rem"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.38rem" }}>
              02 / TECH STACK &amp; LOGOS
            </div>
            <h2 id="skills-heading" className="section-heading">
              Tools I build with
            </h2>
            <p className="section-lead">
              Select any logo to inspect how it fits into my production architecture and request path.
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter stack by domain">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className="filter-btn"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Brand Logo Showcase Wall */}
        <div className="logo-wall-grid" style={{ position: "relative", zIndex: 1, marginBottom: "1.5rem" }}>
          {visibleSkills.map((skill) => {
            const isSelected = activeSkill.id === skill.id;
            return (
              <button
                key={skill.id}
                type="button"
                onClick={() => {
                  setSelectedId(skill.id);
                  setHasClickedSkill(true);
                  runTraceAnimation();
                }}
                aria-pressed={isSelected}
                className="logo-showcase-tile"
                style={{
                  background: isSelected ? "var(--accent-soft)" : undefined,
                  borderColor: isSelected ? "var(--accent)" : undefined
                }}
              >
                <div className="logo-showcase-badge">
                  <TechBrandIcon icon={skill.iconKey} size={34} />
                </div>
                <div style={{ fontWeight: 600, fontSize: "0.88rem", color: "var(--text-primary)", textAlign: "center" }}>
                  {skill.name}
                </div>
                <span className="font-mono" style={{ fontSize: "0.66rem", color: isSelected ? "var(--accent)" : "var(--text-secondary)" }}>
                  {skill.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Logo Inspector & Live Request Trace */}
        <div className="bezel-outer" style={{ position: "relative", zIndex: 1 }}>
          <div
            className="bezel-inner"
            style={{
              padding: "1.1rem 1.25rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.9rem"
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.9rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", flex: "1 1 320px", minWidth: 0 }}>
                <span
                  style={{
                    width: "46px",
                    height: "46px",
                    borderRadius: "12px",
                    background: "var(--surface)",
                    border: "1px solid var(--border-strong)",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0
                  }}
                >
                  <TechBrandIcon icon={activeSkill.iconKey} size={28} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexWrap: "wrap" }}>
                    <strong style={{ fontSize: "1.02rem" }}>{activeSkill.name}</strong>
                    {hasClickedSkill && (
                      <span
                        aria-live="polite"
                        className="font-mono"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.28rem",
                          fontSize: "0.74rem",
                          color: "var(--accent)",
                          fontWeight: 700
                        }}
                      >
                        <CheckCircle2 size={13} aria-hidden="true" />
                        Focused: {activeSkill.name}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: "0.14rem" }}>
                    {activeSkill.proof}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
                <button
                  type="button"
                  onClick={runTraceAnimation}
                  className="btn-secondary"
                  style={{ fontSize: "0.8rem", padding: "0.46rem 0.85rem" }}
                >
                  <Play size={13} aria-hidden="true" />
                  Trace Flow
                </button>
                <Link
                  href={`/projects/${activeSkill.projectId}`}
                  className="btn-jelly"
                  style={{ fontSize: "0.82rem", padding: "0.46rem 0.9rem", flexShrink: 0 }}
                >
                  <span>See shipped work</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.45rem",
                paddingTop: "0.65rem",
                borderTop: "1px dashed var(--border-strong)"
              }}
            >
              <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)", marginRight: "0.25rem" }}>
                LIVE PATH
              </span>
              {activeTrace.map((hop, idx) => {
                const lit = traceHop >= idx;
                return (
                  <React.Fragment key={hop}>
                    {idx > 0 && (
                      <span aria-hidden="true" style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                        -&gt;
                      </span>
                    )}
                    <span
                      className="font-mono"
                      style={{
                        fontSize: "0.73rem",
                        fontWeight: 600,
                        padding: "0.2rem 0.6rem",
                        borderRadius: "9999px",
                        border: `1px solid ${lit ? "var(--accent)" : "var(--border)"}`,
                        background: lit ? "var(--accent-soft)" : "transparent",
                        color: lit ? "var(--accent)" : "var(--text-secondary)",
                        transition: "all 200ms ease"
                      }}
                    >
                      {hop}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
