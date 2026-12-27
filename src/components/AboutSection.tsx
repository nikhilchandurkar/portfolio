"use client";

import React, { useState } from "react";
import { MapPin, ChevronRight } from "lucide-react";
import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { triggerThreeGelImpulse } from "./ThreeScrollStage";
import { RevealText } from "./RevealText";

const FOCUS_PILLARS = [
  {
    num: "01",
    title: "API & System Design",
    detail: "Scalable Python & Django backends engineered for clarity and speed.",
    proof: "Designed unified API gateways with multi-provider failover, canonical schemas, and warm Redis caching."
  },
  {
    num: "02",
    title: "AI & Document Intelligence",
    detail: "Computer vision, OCR extraction, and automated async workflows.",
    proof: "Turned multi-second PDF extraction bottlenecks into fast parallel PaddleOCR & PyTorch workers."
  },
  {
    num: "03",
    title: "Interactive Web & Real-Time",
    detail: "WebSockets, modern React interfaces, and responsive full-stack builds.",
    proof: "Shipped live Django Channels chat apps alongside fast client sites hosted on Vercel."
  },
  {
    num: "04",
    title: "Security & Cloud Shipping",
    detail: "Encrypted data pipelines, Docker containers, and automated deploys.",
    proof: "Delivered JWT/AES security and production releases across Linux and air-gapped environments."
  }
];

export function AboutSection() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  return (
    <section id="about" className="section-pad" aria-labelledby="about-heading">
      <div className="container-shell">
        <div style={{ position: "relative", zIndex: 1, marginBottom: "2.5rem" }}>
          <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.38rem" }}>
            05 / ENGINEERING PHILOSOPHY
          </div>
          <RevealText
            id="about-heading"
            as="h2"
            text="Predictable under scale. Calm on the surface."
            className="section-heading"
          />
        </div>

        <div className="two-col-grid" style={{ gap: "clamp(2rem, 5vw, 4.5rem)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatarUrl}
                alt={`${profile.displayName} portrait`}
                width={76}
                height={76}
                style={{
                  width: "76px",
                  height: "76px",
                  borderRadius: "20px",
                  objectFit: "cover",
                  border: "1px solid var(--border-strong)",
                  flexShrink: 0
                }}
              />
              <div style={{ minWidth: 0 }}>
                <h3 style={{ fontSize: "1.22rem", fontWeight: 700 }}>
                  {profile.displayName}
                </h3>
                <div
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--accent)",
                    fontWeight: 600,
                    marginTop: "0.15rem"
                  }}
                >
                  {profile.role}
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    fontSize: "0.83rem",
                    color: "var(--text-secondary)",
                    marginTop: "0.25rem"
                  }}
                >
                  <MapPin size={13} aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <blockquote
              style={{
                margin: 0,
                padding: "0.65rem 0 0.65rem 1.05rem",
                borderLeft: "3px solid var(--accent)",
                fontSize: "1rem",
                color: "var(--text-primary)",
                fontWeight: 500
              }}
            >
              {profile.githubBio}
            </blockquote>

            {profile.summary.map((para, idx) => (
              <p
                key={idx}
                style={{
                  margin: 0,
                  color: "var(--text-secondary)",
                  fontSize: "0.97rem"
                }}
              >
                {para}
              </p>
            ))}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", paddingTop: "0.2rem" }}>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="gel-chip"
                style={{ textDecoration: "none" }}
              >
                <GitHubIcon size={14} />
                github.com/nikhilchandurkar
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="gel-chip"
                style={{ textDecoration: "none" }}
              >
                <LinkedInIcon size={14} />
                LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Clickable interactive engineering pillars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {FOCUS_PILLARS.map((pillar, idx) => {
              const isOpen = expandedIdx === idx;
              return (
                <button
                  key={pillar.title}
                  type="button"
                  onClick={() => {
                    setExpandedIdx(isOpen ? null : idx);
                    triggerThreeGelImpulse(1.1, -0.5);
                  }}
                  aria-expanded={isOpen}
                  className="interactive-row gel-surface"
                  style={{
                    width: "100%",
                    textAlign: "left",
                    background: isOpen ? "var(--accent-soft)" : undefined,
                    borderColor: isOpen ? "var(--accent)" : undefined,
                    paddingBlock: "1.1rem",
                    paddingInline: "1.2rem",
                    borderRadius: "22px",
                    cursor: "pointer",
                    display: "grid",
                    gridTemplateColumns: "34px minmax(0, 1fr) 20px",
                    gap: "0.75rem",
                    alignItems: "start"
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: "0.84rem",
                      fontWeight: 700,
                      color: "var(--accent)",
                      paddingTop: "0.15rem"
                    }}
                  >
                    {pillar.num}
                  </span>
                  <div>
                    <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
                      {pillar.title}
                    </div>
                    <p
                      style={{
                        margin: "0.26rem 0 0",
                        fontSize: "0.9rem",
                        color: "var(--text-secondary)"
                      }}
                    >
                      {pillar.detail}
                    </p>
                    {isOpen && (
                      <p
                        style={{
                          margin: "0.55rem 0 0",
                          fontSize: "0.86rem",
                          color: "var(--accent)",
                          fontWeight: 600
                        }}
                      >
                        {pillar.proof}
                      </p>
                    )}
                  </div>
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    style={{
                      color: "var(--accent)",
                      transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                      transition: "transform 240ms ease",
                      marginTop: "0.2rem"
                    }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
