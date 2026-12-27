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
 * 2. Banking & Financial Data API Gateway (Professional work · Private source)
 */
export function FeaturedWorkSection() {
  const [chatStep, setChatStep] = useState<number | null>(null);
  const [retryMode, setRetryMode] = useState(false);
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
    }, 320);
  };

  const gatewayView =
    scenario === "cache"
      ? {
          path: "Client -> Gateway -> Identifier Cache Hit -> Canonical Response",
          provider: "None (served from DB cache)",
          note: "Cached eligible verification responses keyed by primary identifier to reduce repeat external provider calls.",
          json: {
            status: "success",
            source: "cache",
            reference_id: "DEMO-1024",
            data: { verified: true, schema: "canonical_v1" }
          }
        }
      : scenario === "timeout"
        ? {
            path: "Client -> Gateway -> Provider A (Timeout) -> Provider B (Fallback) -> Canonical Response",
            provider: "Provider B (secondary fallback)",
            note: "Read/idempotent checks retry safely by reference ID; mutating operations are never retried blindly.",
            json: {
              status: "success",
              provider_used: "provider_b",
              fallback_triggered: true,
              reference_id: "DEMO-1024",
              data: { verified: true, schema: "canonical_v1" }
            }
          }
        : {
            path: "Client -> Gateway -> Provider A -> Canonical Response",
            provider: "Provider A (primary)",
            note: "Normal request maps provider-specific fields into one consistent canonical schema across banking & KYC APIs.",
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
        <div style={{ marginBottom: "2rem" }}>
          <div className="font-mono" style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.4rem" }}>
            01 / FEATURED ENGINEERING WORK
          </div>
          <h2
            id="featured-work-heading"
            style={{
              fontFamily: "var(--font-display), sans-serif",
              fontSize: "clamp(1.9rem, 3.8vw, 2.9rem)",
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
          className="gel-surface"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "1.75rem",
            padding: "clamp(1.25rem, 2.8vw, 2rem)",
            marginBottom: "1.5rem"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <div className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--accent)" }}>
                01 · PUBLIC REPOSITORY · OPEN SOURCE
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.55rem", margin: 0 }}>
                ChitChat — Real-Time Messaging
              </h3>
              <p style={{ margin: 0, color: "var(--text-primary)", fontSize: "0.95rem", fontWeight: 500 }}>
                What if the server saves a message, but the sender never receives the acknowledgement?
              </p>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.55 }}>
                Explore how the Django Channels consumer verifies membership, checks <code className="font-mono">client_msg_id</code> deduplication, writes to MySQL, and records an outbox event for Redis Streams &amp; Celery delivery.
              </p>
              <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", fontSize: "0.74rem" }}>
                <a href="https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/realtime/consumers.py" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
                  consumers.py
                </a>
                <a href="https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/messages_app/models.py" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
                  messages_app/models.py
                </a>
                <a href="https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/outbox/models.py" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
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
                style={{ fontSize: "0.85rem", padding: "0.55rem 1.05rem" }}
              >
                Inspect the code
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <Link
                href="/projects/realtime-chat-app"
                className="btn-secondary"
                style={{ fontSize: "0.85rem", padding: "0.55rem 1rem" }}
              >
                Case Study
              </Link>
            </div>
          </div>

          <div
            style={{
              borderRadius: "12px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="font-mono" style={{ fontSize: "0.71rem", fontWeight: 700, color: "var(--accent)" }}>
                MESSAGE DELIVERY LIFECYCLE
              </span>
              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>
                Interactive simulation
              </span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              <button
                type="button"
                onClick={() => runChatSimulation(false)}
                className="btn-jelly font-mono"
                style={{ padding: "0.38rem 0.78rem", fontSize: "0.73rem", borderRadius: "8px" }}
              >
                <Play size={12} aria-hidden="true" />
                Send sample message
              </button>
              <button
                type="button"
                onClick={() => runChatSimulation(true)}
                className="btn-secondary font-mono"
                style={{ padding: "0.36rem 0.72rem", fontSize: "0.73rem", borderRadius: "8px" }}
              >
                <RotateCcw size={12} aria-hidden="true" />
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
                      border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                      background: active ? "var(--accent-soft)" : "var(--surface-raised)",
                      color: active ? "var(--text-primary)" : "var(--text-secondary)",
                      fontSize: "0.73rem"
                    }}
                  >
                    {idx + 1}. {display}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* STORY 2: BANKING & FINANCIAL DATA API GATEWAY (PROFESSIONAL WORK · PRIVATE SOURCE) */}
        <div
          className="gel-surface"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
            gap: "1.75rem",
            padding: "clamp(1.25rem, 2.8vw, 2rem)"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <div className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--accent)" }}>
                02 · PROFESSIONAL WORK · PRIVATE SOURCE
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.55rem", margin: 0 }}>
                Banking &amp; Financial Data API Gateway
              </h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                Connects banking and lending applications to external KYC, credit, GST, and verification providers through one canonical schema. My work focused on multi-tenant endpoint routing, timeout fallback, response caching, statement OCR pipelines, and per-bank billing/error logging.
              </p>
              <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                <strong style={{ color: "var(--text-primary)" }}>Engineering trade-offs:</strong> Cached eligible verification responses keyed by primary identifier to reduce repeat provider calls, while keeping mutating operations strictly non-retriable.
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {["Python", "Django", "DRF", "MySQL", "PostgreSQL", "Docker", "JWT", "AES"].map((t) => (
                <span key={t} className="gel-chip font-mono" style={{ fontSize: "0.72rem" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              borderRadius: "12px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface)",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="font-mono" style={{ fontSize: "0.71rem", fontWeight: 700, color: "var(--accent)" }}>
                EXPLORE A SIMULATED GATEWAY REQUEST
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
                    padding: "0.36rem 0.72rem",
                    borderRadius: "8px",
                    border: `1px solid ${scenario === tab.id ? "var(--accent)" : "var(--border-strong)"}`,
                    background: scenario === tab.id ? "var(--accent-soft)" : "var(--surface-raised)",
                    color: scenario === tab.id ? "var(--accent)" : "var(--text-primary)",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div
              className="font-mono"
              style={{
                fontSize: "0.72rem",
                color: "var(--accent)",
                padding: "0.45rem 0.65rem",
                borderRadius: "8px",
                background: "var(--surface-raised)",
                border: "1px solid var(--border)"
              }}
            >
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
                borderRadius: "8px",
                background: "var(--surface-raised)",
                border: "1px solid var(--border)",
                fontSize: "0.71rem",
                color: "var(--text-primary)",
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
