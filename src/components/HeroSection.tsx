"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { profile } from "@/content/profile";

type HeroSystem = "gateway" | "ocr" | "realtime";

const HERO_SYSTEMS: Record<
  HeroSystem,
  {
    label: string;
    nodes: [string, string, string, string];
    detail: string;
  }
> = {
  gateway: {
    label: "API Gateway",
    nodes: ["Client", "Auth & Cache", "Provider Failover", "Cost Ledger"],
    detail: "Unified Django/DRF routing with identifier caching, secondary failover, and per-outcome billing."
  },
  ocr: {
    label: "OCR Pipeline",
    nodes: ["Document PDF", "Celery Queue", "PaddleOCR GPU", "JSON / Excel"],
    detail: "Asynchronous financial statement extraction with queue visibility and reconciled analytics output."
  },
  realtime: {
    label: "WebSocket",
    nodes: ["Client WS", "Daphne ASGI", "MySQL + Outbox", "Redis Streams"],
    detail: "Authenticated Django Channels rooms with transactional outbox events and worker fan-out."
  }
};

export function HeroSection() {
  const [copied, setCopied] = useState(false);
  const [activeSystem, setActiveSystem] = useState<HeroSystem>("gateway");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const current = HERO_SYSTEMS[activeSystem];

  return (
    <section id="top" className="hero-canvas" aria-label="Introduction">
      <div className="hero-dot-grid" aria-hidden="true" />
      <div className="container-shell" style={{ position: "relative" }}>
        <div className="showcase-split" style={{ alignItems: "center" }}>
          {/* Left: Identity, intro & direct actions */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatarUrl}
                alt={profile.displayName}
                width={44}
                height={44}
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "999px",
                  objectFit: "cover"
                }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span className="status-dot" aria-hidden="true" />
                <span className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
                  Backend Developer · {profile.location}
                </span>
              </div>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.45rem, 5.2vw, 3.6rem)",
                letterSpacing: "-0.04em",
                lineHeight: 1.04,
                marginBottom: "1.1rem"
              }}
            >
              {profile.displayName}
            </h1>

            <p
              style={{
                margin: "0 0 1.85rem",
                fontSize: "clamp(1.02rem, 1.8vw, 1.16rem)",
                lineHeight: 1.55,
                color: "var(--text-secondary)",
                maxWidth: "48ch"
              }}
            >
              I design Python and Django backends—financial API gateways, asynchronous OCR pipelines, and real-time messaging systems.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.7rem 1.2rem" }}>
              <a
                href={profile.links.resume}
                download="Nikhil_Chandurkar_Resume.pdf"
                className="btn-primary"
              >
                <Download size={14} aria-hidden="true" />
                <span>Download Résumé</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="btn-secondary"
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? "Copied email" : profile.email}</span>
              </button>

              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-link">
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-link">
                <span>LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Interactive architectural signal diagram (no box wrapper) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="underline-tablist" role="tablist" aria-label="Core backend architectures">
              {(Object.keys(HERO_SYSTEMS) as HeroSystem[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeSystem === key}
                  onClick={() => setActiveSystem(key)}
                  className="underline-tab"
                >
                  {HERO_SYSTEMS[key].label}
                </button>
              ))}
            </div>

            <svg
              viewBox="0 0 460 156"
              width="100%"
              role="img"
              aria-label={`${current.label} flow: ${current.nodes.join(" to ")}`}
              style={{ display: "block", overflow: "visible" }}
            >
              {/* Connecting lines with animated signal flow */}
              <line x1="58" y1="48" x2="174" y2="48" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="58" y1="48" x2="174" y2="48" stroke="var(--signal)" strokeWidth="1.75" className="svg-flow-animated" />

              <line x1="174" y1="48" x2="292" y2="48" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="174" y1="48" x2="292" y2="48" stroke="var(--signal)" strokeWidth="1.75" className="svg-flow-animated" />

              <line x1="292" y1="48" x2="404" y2="48" stroke="var(--border-strong)" strokeWidth="1.5" />
              <line x1="292" y1="48" x2="404" y2="48" stroke="var(--signal)" strokeWidth="1.75" className="svg-flow-animated" />

              {/* Vertical drop to outcome rail */}
              <path
                d="M 174 48 L 174 108 L 404 108 L 404 48"
                fill="none"
                stroke="var(--border)"
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />

              {current.nodes.map((label, idx) => {
                const x = 58 + idx * 115;
                const isTerminal = idx === 3;
                return (
                  <g key={label}>
                    <circle
                      cx={x}
                      cy={48}
                      r={isTerminal ? 9 : 7}
                      fill={isTerminal ? "var(--signal)" : "var(--page-bg)"}
                      stroke={isTerminal ? "var(--signal)" : "var(--text-primary)"}
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={24}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "10.5px",
                        fontWeight: 500
                      }}
                    >
                      {label}
                    </text>
                    <text
                      x={x}
                      y={76}
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "9.5px"
                      }}
                    >
                      0{idx + 1}
                    </text>
                  </g>
                );
              })}

              <text
                x="289"
                y="128"
                textAnchor="middle"
                fill="var(--text-secondary)"
                style={{ fontFamily: "var(--font-mono), monospace", fontSize: "10px" }}
              >
                Async logging · telemetry · audit trail
              </text>
            </svg>

            <p className="rule-callout" style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-secondary)" }}>
              {current.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
