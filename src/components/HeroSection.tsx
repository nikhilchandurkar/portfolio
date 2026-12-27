"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { BackendArchitecture3D } from "./BackendArchitecture3D";

const IMPACT_ITEMS = [
  {
    value: "ChitChat",
    label: "Open-source real-time messaging",
    methodology: "Inspectable Django Channels + MySQL + Outbox + Redis Streams codebase on GitHub."
  },
  {
    value: "Gateway",
    label: "Multi-provider API routing",
    methodology: "Professional work (private source): unified request/response normalization and response caching to reduce repeat provider calls."
  },
  {
    value: "18 / 18",
    label: "Benchmark PDFs reconciled",
    methodology: "Balances reconciled on 18 of 18 benchmark PDFs covering 13,801 transactions (balance checks only, not overall OCR accuracy)."
  },
  {
    value: "4 Live",
    label: "Client websites deployed",
    methodology: "Asha Infinity Global, OroShine Dental, Grace Ville, and VANDIL CLOTHS deployed on Cloudflare Pages and Vercel."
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
          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            <div
              className="font-mono"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.55rem",
                fontSize: "0.8rem",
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
                  background: "#34d399"
                }}
              />
              <span>Python backend engineer · Pune, India</span>
            </div>

            <h1
              style={{
                fontFamily: "var(--font-display), sans-serif",
                fontSize: "clamp(2.4rem, 5.8vw, 4.85rem)",
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                color: "var(--text-primary)",
                margin: 0
              }}
            >
              Nikhil Chandurkar
            </h1>

            <p
              style={{
                fontSize: "clamp(1.05rem, 1.4vw, 1.2rem)",
                lineHeight: 1.6,
                color: "var(--text-secondary)",
                maxWidth: "52ch",
                margin: 0
              }}
            >
              I build banking APIs, reconcile financial data and develop real-time messaging systems with Python and Django.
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
                <span>Explore work</span>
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

            {/* Quiet Text Links */}
            <div
              className="font-mono"
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "1.1rem",
                fontSize: "0.8rem",
                marginTop: "0.2rem"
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

        {/* Short Verifiable Impact Row */}
        <div
          style={{
            marginTop: "clamp(1.25rem, 3vw, 2.25rem)",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            paddingBlock: "clamp(1.35rem, 2.5vw, 2rem)"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "1.25rem"
            }}
          >
            {IMPACT_ITEMS.map((item, idx) => {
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
                      fontSize: "clamp(1.65rem, 2.8vw, 2.25rem)",
                      fontWeight: 600,
                      letterSpacing: "-0.025em",
                      color: isOpen ? "var(--accent)" : "var(--text-primary)",
                      lineHeight: 1.1
                    }}
                  >
                    {item.value}
                  </div>
                  <div style={{ fontSize: "0.92rem", fontWeight: 600, color: "var(--text-primary)" }}>
                    {item.label}
                  </div>
                  <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
                    {isOpen ? "Hide scope −" : "Verify scope +"}
                  </div>
                </button>
              );
            })}
          </div>

          {activeMetric !== null && (
            <div
              className="spotlight-enter"
              style={{
                marginTop: "1rem",
                padding: "0.8rem 1rem",
                borderRadius: "12px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                fontSize: "0.86rem",
                color: "var(--text-secondary)",
                lineHeight: 1.55
              }}
            >
              <strong style={{ color: "var(--text-primary)" }}>
                {IMPACT_ITEMS[activeMetric].value} — {IMPACT_ITEMS[activeMetric].label}:
              </strong>{" "}
              {IMPACT_ITEMS[activeMetric].methodology}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
