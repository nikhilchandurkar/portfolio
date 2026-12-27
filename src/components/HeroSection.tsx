"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { BackendArchitecture3D } from "./BackendArchitecture3D";
import { AnimatedScoreCounter } from "./AnimatedScoreCounter";

const IMPACT_METRICS = [
  {
    value: "161+",
    label: "Production APIs",
    methodology: "161 documented endpoints across 33 Django URL modules covering KYC, MCA/GST, Litigation/BGV, Credit Bureau, and async analyzers."
  },
  {
    value: "13,801",
    label: "Transactions reconciled",
    methodology: "Benchmark across 18 multi-bank & password-protected PDF statements processed by the in-house Bank Statement Analyzer with 100% balance reconciliation."
  },
  {
    value: "20–40%",
    label: "Vendor cost reduction",
    methodology: "Achieved by caching verification responses keyed on primary identifiers and serving repeat lookups from the database instead of re-calling external providers."
  },
  {
    value: "33",
    label: "Django modules",
    methodology: "Modular service architecture supporting 3–7 banks per shared API with isolated per-bank billing, trace logging, and UAT/Prod environment switching."
  }
];

export function HeroSection() {
  const [activeMetric, setActiveMetric] = useState<number | null>(null);

  return (
    <section id="top" aria-label="Introduction">
      <div className="container-shell">
        <div
          className="hero-stage"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
            alignItems: "center",
            gap: "clamp(2rem, 5vw, 4rem)",
            paddingTop: "clamp(2.5rem, 6vw, 4.5rem)",
            paddingBottom: "clamp(2rem, 4vw, 3.5rem)"
          }}
        >
          {/* Left Column: Identity & Clear Value Proposition */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
            <div
              className="font-mono"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                fontSize: "0.78rem",
                color: "var(--text-secondary)",
                width: "fit-content"
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "9999px",
                  background: "#34d399",
                  boxShadow: "0 0 10px rgba(52, 211, 153, 0.7)"
                }}
              />
              <span>Available for backend engineering opportunities</span>
            </div>

            <div>
              <h1
                style={{
                  fontFamily: "var(--font-display), sans-serif",
                  fontSize: "clamp(2.75rem, 6.2vw, 5.25rem)",
                  fontWeight: 700,
                  lineHeight: 0.98,
                  letterSpacing: "-0.035em",
                  color: "var(--text-primary)",
                  margin: 0
                }}
              >
                Nikhil Chandurkar.
              </h1>
              <p
                style={{
                  fontFamily: "var(--font-display), sans-serif",
                  fontSize: "clamp(1.25rem, 2.3vw, 1.75rem)",
                  fontWeight: 500,
                  lineHeight: 1.25,
                  letterSpacing: "-0.02em",
                  color: "var(--accent)",
                  margin: "0.65rem 0 0"
                }}
              >
                I build the systems behind financial applications.
              </p>
            </div>

            <p
              style={{
                fontSize: "clamp(1rem, 1.3vw, 1.12rem)",
                lineHeight: 1.65,
                color: "var(--text-secondary)",
                maxWidth: "54ch",
                margin: 0
              }}
            >
              Backend engineer based in Pune, building Python and Django APIs, banking analytics platforms and intelligent document processing systems.
            </p>

            {/* Primary CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem", marginTop: "0.25rem" }}>
              <Link
                href="#featured-work"
                className="btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.72rem 1.3rem",
                  borderRadius: "9999px",
                  fontWeight: 600,
                  fontSize: "0.92rem",
                  background: "var(--text-primary)",
                  color: "var(--page-bg)",
                  textDecoration: "none"
                }}
              >
                <span>Explore my work</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>

              <a
                href={profile.links.resume}
                download="Nikhil_Chandurkar_Resume.pdf"
                className="btn-secondary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.7rem 1.2rem",
                  borderRadius: "9999px",
                  fontWeight: 500,
                  fontSize: "0.92rem",
                  border: "1px solid var(--border-strong)",
                  background: "var(--surface)",
                  color: "var(--text-primary)",
                  textDecoration: "none"
                }}
              >
                <span>Download résumé</span>
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            {/* Clean Social Row */}
            <div
              className="font-mono"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "1.1rem",
                fontSize: "0.8rem",
                marginTop: "0.25rem"
              }}
            >
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                GitHub
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                LinkedIn
              </a>
              {profile.links.other?.[0] && (
                <a href={profile.links.other[0].href} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                  Medium
                </a>
              )}
              <a href={`mailto:${profile.email}`} style={{ color: "var(--text-secondary)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                <Mail size={13} aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Backend Architecture Stack */}
          <div>
            <BackendArchitecture3D />
          </div>
        </div>

        {/* Section 4: Engineering Impact — Large Editorial Numbers with Click-to-Expand Methodology */}
        <div
          style={{
            marginTop: "clamp(1.5rem, 3vw, 2.5rem)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            paddingBlock: "clamp(1.5rem, 3vw, 2.25rem)"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "1.25rem"
            }}
          >
            {IMPACT_METRICS.map((item, idx) => {
              const isOpen = activeMetric === idx;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setActiveMetric(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  style={{
                    textAlign: "left",
                    background: "transparent",
                    border: "none",
                    borderLeft: idx > 0 ? "1px solid var(--border)" : "none",
                    paddingLeft: idx > 0 ? "1.25rem" : "0",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.25rem"
                  }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-display), sans-serif",
                      fontSize: "clamp(2rem, 3.6vw, 2.85rem)",
                      fontWeight: 500,
                      letterSpacing: "-0.03em",
                      color: isOpen ? "var(--accent)" : "var(--text-primary)",
                      lineHeight: 1.05
                    }}
                  >
                    <AnimatedScoreCounter value={item.value} delayMs={idx * 90} />
                  </div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    {item.label}
                  </div>
                  <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
                    {isOpen ? "Hide methodology −" : "Inspect methodology +"}
                  </div>
                </button>
              );
            })}
          </div>

          {activeMetric !== null && (
            <div
              className="spotlight-enter"
              style={{
                marginTop: "1.15rem",
                padding: "0.85rem 1.1rem",
                borderRadius: "12px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                fontSize: "0.88rem",
                color: "var(--text-secondary)",
                lineHeight: 1.55
              }}
            >
              <strong style={{ color: "var(--text-primary)" }}>
                {IMPACT_METRICS[activeMetric].value} {IMPACT_METRICS[activeMetric].label}:
              </strong>{" "}
              {IMPACT_METRICS[activeMetric].methodology}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
