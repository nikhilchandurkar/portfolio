"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  ENABLE_PROFESSIONAL_CASE_STUDY,
  professionalCaseStudy
} from "@/content/professionalCaseStudy";

type RouteCase = "direct" | "cache" | "retry";

const ROUTE_CASES: Record<
  RouteCase,
  {
    label: string;
    attempts: number;
    billable: string;
    targetLabel: string;
    note: string;
    payload: Record<string, unknown>;
  }
> = {
  direct: {
    label: "Provider call",
    attempts: 1,
    billable: "Yes (1)",
    targetLabel: "Primary Provider",
    note: "Standard request validated, forwarded to the primary provider, and normalized into one schema.",
    payload: {
      status: "ok",
      source: "provider_primary",
      attempts: 1,
      billable: true
    }
  },
  cache: {
    label: "Cache hit",
    attempts: 0,
    billable: "No (0)",
    targetLabel: "Identifier Cache",
    note: "Eligible repeat lookups return from cache without calling an external provider.",
    payload: {
      status: "ok",
      source: "cache",
      attempts: 0,
      billable: false
    }
  },
  retry: {
    label: "Timeout & retry",
    attempts: 2,
    billable: "Yes (1)",
    targetLabel: "Fallback Provider",
    note: "Idempotent checks retry on a secondary provider while keeping client billing tied to the single delivered result.",
    payload: {
      status: "ok",
      source: "provider_fallback",
      attempts: 2,
      billable: true
    }
  }
};

export function ProfessionalWorkSection() {
  const [activeCase, setActiveCase] = useState<RouteCase>("direct");

  if (!ENABLE_PROFESSIONAL_CASE_STUDY) return null;

  const current = ROUTE_CASES[activeCase];

  return (
    <section id="work" className="section-block" aria-labelledby="work-heading">
      <div className="container-shell">
        <div className="showcase-split">
          {/* Left column: editorial narrative */}
          <div>
            <div className="section-label">Work · 01</div>
            <h2 id="work-heading" style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.75rem)", marginBottom: "0.45rem" }}>
              {professionalCaseStudy.title}
            </h2>
            <p className="font-mono" style={{ margin: "0 0 1.15rem", fontSize: "0.76rem", color: "var(--text-secondary)" }}>
              Backend Developer · Kalolytic Solutions · Feb 2026 – Present
            </p>
            <p style={{ margin: "0 0 1.4rem", color: "var(--text-secondary)", fontSize: "0.96rem", maxWidth: "48ch" }}>
              {professionalCaseStudy.shortDescription}
            </p>
            <Link href={professionalCaseStudy.href} prefetch={false} className="inline-link">
              <span>Read case study</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Right column: interactive SVG gateway routing & billing inspector */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-secondary)" }}>
              How gateway routing &amp; billing counts differ
            </div>

            <div className="underline-tablist" role="tablist" aria-label="Gateway routing scenarios">
              {(Object.keys(ROUTE_CASES) as RouteCase[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeCase === key}
                  onClick={() => setActiveCase(key)}
                  className="underline-tab"
                >
                  {ROUTE_CASES[key].label}
                </button>
              ))}
            </div>

            {/* Interactive SVG Branching Diagram */}
            <svg
              viewBox="0 0 460 128"
              width="100%"
              role="img"
              aria-label={`Gateway flow for ${current.label}: Client to Gateway to ${current.targetLabel} to Ledger`}
              style={{ display: "block" }}
            >
              {/* Client -> Gateway */}
              <line x1="42" y1="64" x2="148" y2="64" stroke="var(--signal)" strokeWidth="2" className="svg-flow-animated" />

              {/* Gateway -> 3 branches: Cache (top), Primary (mid), Fallback (bot) */}
              <path
                d="M 148 64 C 195 64, 195 24, 255 24 L 330 24 C 365 24, 375 64, 418 64"
                fill="none"
                stroke={activeCase === "cache" ? "var(--signal)" : "var(--border)"}
                strokeWidth={activeCase === "cache" ? "2" : "1.2"}
                className={activeCase === "cache" ? "svg-flow-animated" : undefined}
              />
              <path
                d="M 148 64 L 418 64"
                fill="none"
                stroke={activeCase === "direct" ? "var(--signal)" : "var(--border)"}
                strokeWidth={activeCase === "direct" ? "2" : "1.2"}
                className={activeCase === "direct" ? "svg-flow-animated" : undefined}
              />
              <path
                d="M 148 64 C 195 64, 195 104, 255 104 L 330 104 C 365 104, 375 64, 418 64"
                fill="none"
                stroke={activeCase === "retry" ? "var(--signal)" : "var(--border)"}
                strokeWidth={activeCase === "retry" ? "2" : "1.2"}
                className={activeCase === "retry" ? "svg-flow-animated" : undefined}
              />

              {/* Nodes */}
              <circle cx="42" cy="64" r="6" fill="var(--page-bg)" stroke="var(--text-primary)" strokeWidth="2" />
              <text x="42" y="88" textAnchor="middle" fill="var(--text-secondary)" style={{ fontFamily: "var(--font-mono), monospace", fontSize: "10px" }}>
                Client
              </text>

              <circle cx="148" cy="64" r="6" fill="var(--page-bg)" stroke="var(--text-primary)" strokeWidth="2" />
              <text x="148" y="88" textAnchor="middle" fill="var(--text-secondary)" style={{ fontFamily: "var(--font-mono), monospace", fontSize: "10px" }}>
                Gateway
              </text>

              <circle cx="290" cy="24" r="5" fill={activeCase === "cache" ? "var(--signal)" : "var(--page-bg)"} stroke={activeCase === "cache" ? "var(--signal)" : "var(--border-strong)"} strokeWidth="1.5" />
              <text x="290" y="13" textAnchor="middle" fill={activeCase === "cache" ? "var(--text-primary)" : "var(--text-secondary)"} style={{ fontFamily: "var(--font-mono), monospace", fontSize: "10px" }}>
                Identifier Cache
              </text>

              <circle cx="290" cy="64" r="5" fill={activeCase === "direct" ? "var(--signal)" : "var(--page-bg)"} stroke={activeCase === "direct" ? "var(--signal)" : "var(--border-strong)"} strokeWidth="1.5" />
              <text x="290" y="53" textAnchor="middle" fill={activeCase === "direct" ? "var(--text-primary)" : "var(--text-secondary)"} style={{ fontFamily: "var(--font-mono), monospace", fontSize: "10px" }}>
                Primary Provider
              </text>

              <circle cx="290" cy="104" r="5" fill={activeCase === "retry" ? "var(--signal)" : "var(--page-bg)"} stroke={activeCase === "retry" ? "var(--signal)" : "var(--border-strong)"} strokeWidth="1.5" />
              <text x="290" y="120" textAnchor="middle" fill={activeCase === "retry" ? "var(--text-primary)" : "var(--text-secondary)"} style={{ fontFamily: "var(--font-mono), monospace", fontSize: "10px" }}>
                Timeout → Fallback
              </text>

              <circle cx="418" cy="64" r="7" fill="var(--signal)" />
              <text x="418" y="88" textAnchor="middle" fill="var(--text-primary)" style={{ fontFamily: "var(--font-mono), monospace", fontSize: "10px", fontWeight: 600 }}>
                Ledger
              </text>
            </svg>

            {/* Tabular accounting comparison */}
            <div className="metric-strip">
              <div>
                <div className="metric-value">1</div>
                <div className="metric-caption">Incoming request</div>
              </div>
              <div>
                <div className="metric-value">{current.attempts}</div>
                <div className="metric-caption">Provider attempts</div>
              </div>
              <div>
                <div className="metric-value">{current.billable}</div>
                <div className="metric-caption">Client billable</div>
              </div>
            </div>

            <p style={{ margin: 0, fontSize: "0.87rem", color: "var(--text-secondary)" }}>
              {current.note}
            </p>

            <div className="rule-callout">
              <pre
                className="font-mono"
                style={{
                  margin: 0,
                  fontSize: "0.76rem",
                  lineHeight: 1.5,
                  color: "var(--text-primary)",
                  overflowX: "auto"
                }}
              >
                {JSON.stringify(current.payload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
