"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play, RotateCcw } from "lucide-react";

type GatewayScenario = "normal" | "cache" | "timeout";

const CHITCHAT_STEPS = [
  "Client sends message with client_msg_id",
  "Django Channels consumer checks room membership",
  "Message saved in MySQL & outbox event recorded",
  "Redis Streams + Celery deliver to recipient"
];

/**
 * Featured Engineering Work:
 * 1. ChitChat (Public source code — #1 Priority)
 * 2. Financial Data API Gateway (Professional work · Private source — 3 local simulation scenarios)
 */
export function FeaturedWorkSection() {
  // ChitChat message lifecycle simulation
  const [chatStep, setChatStep] = useState<number | null>(null);
  const [retryMode, setRetryMode] = useState(false);

  // API Gateway 3-scenario local simulation
  const [scenario, setScenario] = useState<GatewayScenario>("normal");

  const runChatSimulation = (isRetry = false) => {
    setRetryMode(isRetry);
    setChatStep(0);
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      if (step >= CHITCHAT_STEPS.length) {
        window.clearInterval(timer);
        return;
      }
      setChatStep(step);
    }, 360);
  };

  const gatewayView =
    scenario === "cache"
      ? {
          path: "Client → Gateway → Identifier Cache Hit → Normalized Response",
          provider: "None (served from DB cache)",
          note: "Cached eligible responses to reduce repeat provider calls. Stale data is avoided via TTL/refresh rules.",
          json: {
            status: "success",
            source: "cache",
            reference_id: "DEMO-1024",
            data: { verified: true, schema: "canonical_v1" }
          }
        }
      : scenario === "timeout"
        ? {
            path: "Client → Gateway → Provider A (Timeout) → Provider B (Fallback) → Normalized Response",
            provider: "Provider B (secondary fallback)",
            note: "Read/idempotent checks can retry by reference ID; mutating/payment operations are never retried blindly.",
            json: {
              status: "success",
              provider_used: "provider_b",
              fallback_triggered: true,
              reference_id: "DEMO-1024",
              data: { verified: true, schema: "canonical_v1" }
            }
          }
        : {
            path: "Client → Gateway → Provider A → Normalized Response",
            provider: "Provider A (primary)",
            note: "Normal request maps provider-specific fields into one consistent canonical response.",
            json: {
              status: "success",
              provider_used: "provider_a",
              reference_id: "DEMO-1024",
              data: { verified: true, schema: "canonical_v1" }
            }
          };

  return (
    <section id="featured-work" className="section-pad" aria-labelledby="featured-work-heading">
      <div className="container-shell">
        <div style={{ marginBottom: "2.25rem" }}>
          <div className="font-mono" style={{ fontSize: "0.76rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.45rem" }}>
            01 / FEATURED ENGINEERING WORK
          </div>
          <h2
            id="featured-work-heading"
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "clamp(2rem, 4.2vw, 3.25rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              margin: 0
            }}
          >
            Inspectable code &amp; system design.
          </h2>
        </div>

        {/* STORY 1: CHITCHAT (PUBLIC SOURCE) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "1.75rem",
            padding: "clamp(1.35rem, 3vw, 2.25rem)",
            borderRadius: "20px",
            border: "1px solid var(--border)",
            background: "var(--surface)",
            marginBottom: "1.75rem"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <div className="font-mono" style={{ fontSize: "0.74rem", color: "#34d399" }}>
                01 · PUBLIC REPOSITORY · OPEN SOURCE
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.65rem", margin: 0 }}>
                ChitChat — Real-Time Messaging
              </h3>
              <p style={{ margin: 0, color: "var(--text-primary)", fontSize: "0.96rem", fontWeight: 500 }}>
                What if the server saves a message, but the sender never receives the acknowledgement?
              </p>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.55 }}>
                Explore how the Django Channels consumer checks membership, checks <code className="font-mono">client_msg_id</code> deduplication, writes to MySQL, and records an outbox event for Redis Streams &amp; Celery delivery.
              </p>
              <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", fontSize: "0.75rem" }}>
                <a href="https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/realtime/consumers.py" target="_blank" rel="noopener noreferrer" style={{ color: "#67e8f9", textDecoration: "underline" }}>
                  consumers.py
                </a>
                <a href="https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/messages_app/models.py" target="_blank" rel="noopener noreferrer" style={{ color: "#67e8f9", textDecoration: "underline" }}>
                  messages_app/models.py
                </a>
                <a href="https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/outbox/models.py" target="_blank" rel="noopener noreferrer" style={{ color: "#67e8f9", textDecoration: "underline" }}>
                  outbox/models.py
                </a>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
              <a
                href="https://github.com/nikhilchandurkar/chat-app"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.56rem 1.05rem",
                  borderRadius: "9999px",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  background: "var(--text-primary)",
                  color: "var(--page-bg)",
                  textDecoration: "none"
                }}
              >
                Inspect the code
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <Link
                href="/projects/realtime-chat-app"
                className="gel-chip font-mono"
                style={{ fontSize: "0.78rem", textDecoration: "none" }}
              >
                Case Study
              </Link>
            </div>
          </div>

          {/* Interactive Message Lifecycle Simulation */}
          <div
            style={{
              borderRadius: "14px",
              border: "1px solid var(--border-strong)",
              background: "#08090b",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="font-mono" style={{ fontSize: "0.72rem", color: "#67e8f9" }}>
                WHAT HAPPENS WHEN A MESSAGE IS SENT?
              </span>
              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>
                Interactive simulation
              </span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              <button
                type="button"
                onClick={() => runChatSimulation(false)}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.4rem 0.78rem",
                  borderRadius: "8px",
                  border: "none",
                  background: "var(--accent)",
                  color: "#08090b",
                  fontWeight: 700,
                  fontSize: "0.74rem",
                  cursor: "pointer"
                }}
              >
                <Play size={12} />
                Send sample message
              </button>
              <button
                type="button"
                onClick={() => runChatSimulation(true)}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.38rem 0.72rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-strong)",
                  background: "var(--surface)",
                  color: "var(--text-primary)",
                  fontSize: "0.73rem",
                  cursor: "pointer"
                }}
              >
                <RotateCcw size={12} />
                Simulate Retry (same ID)
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              {CHITCHAT_STEPS.map((label, idx) => {
                const active = chatStep !== null && idx <= chatStep;
                const display =
                  retryMode && idx === 2
                    ? "Deduplication check finds existing client_msg_id — skips duplicate insert"
                    : label;
                return (
                  <div
                    key={label}
                    className="font-mono"
                    style={{
                      padding: "0.48rem 0.7rem",
                      borderRadius: "8px",
                      border: `1px solid ${active ? "#67e8f9" : "var(--border)"}`,
                      background: active ? "rgba(103, 232, 249, 0.08)" : "var(--surface)",
                      color: active ? "var(--text-primary)" : "var(--text-secondary)",
                      fontSize: "0.74rem"
                    }}
                  >
                    {idx + 1}. {display}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* STORY 2: FINANCIAL DATA API GATEWAY (PROFESSIONAL WORK · PRIVATE SOURCE) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "1.75rem",
            padding: "clamp(1.35rem, 3vw, 2.25rem)",
            borderRadius: "20px",
            border: "1px solid var(--border)",
            background: "var(--surface)"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <div className="font-mono" style={{ fontSize: "0.74rem", color: "#a78bfa" }}>
                02 · PROFESSIONAL WORK · PRIVATE SOURCE
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.65rem", margin: 0 }}>
                Financial Data API Gateway
              </h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                Connects multiple client applications to external verification providers through one consistent schema. My contribution focused on endpoint routing, timeout fallback, response caching, and billing/error logging.
              </p>
              <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                <strong style={{ color: "var(--text-primary)" }}>Trade-offs:</strong> Cached eligible responses to reduce repeat provider calls, while avoiding automatic retries on mutating operations.
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {["Python", "Django", "DRF", "MySQL", "Docker", "JWT"].map((t) => (
                <span key={t} className="gel-chip font-mono" style={{ fontSize: "0.72rem" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              borderRadius: "14px",
              border: "1px solid var(--border-strong)",
              background: "#08090b",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="font-mono" style={{ fontSize: "0.72rem", color: "#67e8f9" }}>
                EXPLORE A SIMULATED REQUEST
              </span>
              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>
                Illustrative simulation · Synthetic data
              </span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {(
                [
                  { id: "normal", label: "Normal Request" },
                  { id: "cache", label: "Cache Hit" },
                  { id: "timeout", label: "Provider Timeout" }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScenario(tab.id)}
                  aria-pressed={scenario === tab.id}
                  className="font-mono"
                  style={{
                    padding: "0.38rem 0.72rem",
                    borderRadius: "8px",
                    border: `1px solid ${scenario === tab.id ? "var(--accent)" : "var(--border-strong)"}`,
                    background: scenario === tab.id ? "var(--accent-soft)" : "var(--surface)",
                    color: "var(--text-primary)",
                    fontSize: "0.73rem",
                    cursor: "pointer"
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="font-mono" style={{ fontSize: "0.73rem", color: "#67e8f9", padding: "0.45rem 0.65rem", borderRadius: "8px", background: "var(--surface)" }}>
              Path: {gatewayView.path}
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
              <strong style={{ color: "var(--text-primary)" }}>Provider:</strong> {gatewayView.provider} — {gatewayView.note}
            </div>

            <pre
              className="font-mono"
              style={{
                margin: 0,
                padding: "0.65rem 0.8rem",
                borderRadius: "10px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                fontSize: "0.72rem",
                color: "#9ca3af",
                overflowX: "auto"
              }}
            >
              {JSON.stringify(gatewayView.json, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
