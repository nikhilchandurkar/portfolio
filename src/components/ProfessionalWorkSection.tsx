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
    nodes: string[];
    note: string;
    payload: Record<string, unknown>;
  }
> = {
  direct: {
    label: "Provider call",
    nodes: ["Client", "Gateway", "Primary Provider", "Canonical Response"],
    note: "Standard request validated, forwarded to the provider, and normalized into one schema.",
    payload: {
      status: "ok",
      source: "provider_primary",
      attempts: 1,
      billable: true
    }
  },
  cache: {
    label: "Cache hit",
    nodes: ["Client", "Gateway", "Identifier Cache", "Canonical Response"],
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
    nodes: ["Client", "Gateway", "Primary (Timeout)", "Fallback Provider", "Canonical Response"],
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
            <h2 id="work-heading" style={{ fontSize: "clamp(1.35rem, 2.4vw, 1.65rem)", marginBottom: "0.45rem" }}>
              {professionalCaseStudy.title}
            </h2>
            <p className="font-mono" style={{ margin: "0 0 1.15rem", fontSize: "0.76rem", color: "var(--text-secondary)" }}>
              Associate Backend Engineer · Feb 2026 – Present · Private source
            </p>
            <p style={{ margin: "0 0 1.35rem", color: "var(--text-secondary)", fontSize: "0.96rem", maxWidth: "48ch" }}>
              {professionalCaseStudy.shortDescription}
            </p>
            <Link href={professionalCaseStudy.href} prefetch={false} className="inline-link">
              <span>Read case study</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* Right column: borderless interactive routing flow */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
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

            <div className="flow-track" aria-label="Request path">
              {current.nodes.map((node, idx) => (
                <React.Fragment key={node}>
                  <span className="flow-node">{node}</span>
                  {idx < current.nodes.length - 1 && (
                    <span className="flow-arrow" aria-hidden="true">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--text-secondary)" }}>
              {current.note}
            </p>

            <div className="rule-callout">
              <pre
                className="font-mono"
                style={{
                  margin: 0,
                  fontSize: "0.78rem",
                  lineHeight: 1.55,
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
