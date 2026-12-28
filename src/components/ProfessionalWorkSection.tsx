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
    path: string;
    note: string;
    payload: Record<string, unknown>;
  }
> = {
  direct: {
    label: "Provider call",
    path: "Client → Gateway → Primary Provider → Canonical Response",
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
    path: "Client → Gateway → Identifier Cache → Canonical Response",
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
    path: "Client → Gateway → Primary (Timeout) → Fallback Provider → Canonical Response",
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
        <div className="section-label">Work</div>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.35rem" }}>
          <h2 id="work-heading" style={{ fontSize: "1.25rem" }}>
            {professionalCaseStudy.title}
          </h2>
          <span className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
            Feb 2026 – Present · Private source
          </span>
        </div>

        <p style={{ margin: "0 0 0.75rem", fontSize: "0.86rem", color: "var(--text-secondary)" }}>
          Associate Backend Engineer · Two-engineer backend team
        </p>

        <p style={{ margin: "0 0 1rem", color: "var(--text-primary)", fontSize: "0.97rem" }}>
          {professionalCaseStudy.shortDescription}
        </p>

        <div style={{ marginBottom: "1.5rem" }}>
          <Link href={professionalCaseStudy.href} prefetch={false} className="inline-link">
            <span>Read case study</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* One clean interactive API routing preview without simulation banners */}
        <div className="card-surface" style={{ padding: "1.05rem 1.15rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontSize: "0.84rem", fontWeight: 600 }}>
              How gateway routing &amp; billing counts differ
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }} role="tablist" aria-label="Gateway routing scenarios">
              {(Object.keys(ROUTE_CASES) as RouteCase[]).map((key) => {
                const active = activeCase === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCase(key)}
                    style={{
                      padding: "0.28rem 0.65rem",
                      borderRadius: "6px",
                      border: `1px solid ${active ? "var(--text-primary)" : "var(--border)"}`,
                      background: active ? "var(--accent)" : "transparent",
                      color: active ? "var(--accent-contrast)" : "var(--text-secondary)",
                      fontSize: "0.76rem",
                      fontWeight: 500,
                      cursor: "pointer"
                    }}
                  >
                    {ROUTE_CASES[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="font-mono" style={{ fontSize: "0.76rem", color: "var(--text-primary)", padding: "0.5rem 0.65rem", borderRadius: "6px", background: "var(--surface)" }}>
            {current.path}
          </div>

          <p style={{ margin: 0, fontSize: "0.84rem", color: "var(--text-secondary)" }}>
            {current.note}
          </p>

          <pre
            className="font-mono"
            style={{
              margin: 0,
              padding: "0.65rem 0.75rem",
              borderRadius: "6px",
              background: "var(--surface)",
              fontSize: "0.74rem",
              overflowX: "auto",
              lineHeight: 1.45
            }}
          >
            {JSON.stringify(current.payload, null, 2)}
          </pre>
        </div>
      </div>
    </section>
  );
}
