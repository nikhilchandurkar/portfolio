"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Database, Play, ShieldAlert } from "lucide-react";

/**
 * Featured Engineering Work:
 * 01: Generalized Multi-Vendor API Gateway (connecting multiple client apps via one gateway).
 * 02: ChitChat — Real-Time Messaging Infrastructure (open-source Django ASGI + Outbox + Redis Streams).
 */
export function FeaturedWorkSection() {
  const [simulateFailover, setSimulateFailover] = useState(false);
  const [enableCache, setEnableCache] = useState(false);
  const [apiStatus, setApiStatus] = useState<"idle" | "running" | "done">("idle");
  const [activeHop, setActiveHop] = useState<string>("Ready");

  const runGatewaySimulation = () => {
    setApiStatus("running");
    setActiveHop("Gateway → Auth & Multi-Tenant Routing");
    window.setTimeout(() => {
      if (enableCache) {
        setActiveHop("DB Cache HIT (primary identifier) → 200 OK");
        setApiStatus("done");
        return;
      }
      if (simulateFailover) {
        setActiveHop("Provider A Timeout → Retry by Reference ID → Provider B Failover → 200 OK");
      } else {
        setActiveHop("Provider A → Canonical Schema Map → 200 OK");
      }
      setApiStatus("done");
    }, 420);
  };

  const responsePayload = enableCache
    ? {
        status: "success",
        source: "db_identifier_cache",
        vendor_cost_saved: true,
        reference_id: "DEMO-1024",
        data: { verified: true, schema: "canonical_v2" }
      }
    : simulateFailover
      ? {
          status: "success",
          route: "provider_primary (timeout) -> provider_secondary (failover)",
          retried_by_reference_id: true,
          reference_id: "DEMO-1024",
          data: { verified: true, schema: "canonical_v2" }
        }
      : {
          status: "success",
          route: "provider_primary",
          reference_id: "DEMO-1024",
          data: { verified: true, schema: "canonical_v2" }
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
            Architecture you can interact with.
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", marginTop: "0.5rem", maxWidth: "60ch" }}>
            Focused around my public builds and one generalized multi-vendor API gateway architecture connecting multiple client applications.
          </p>
        </div>

        {/* PROJECT 01: MULTI-VENDOR API GATEWAY (1 Generalized Startup Showcase) */}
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
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.1rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div className="font-mono" style={{ fontSize: "0.74rem", color: "#67e8f9" }}>
                01 · MULTI-VENDOR GATEWAY · SANITIZED ARCHITECTURE
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.65rem", margin: 0 }}>
                Multi-Vendor API Gateway
              </h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.6 }}>
                Centralized Django/DRF gateway connecting multiple client applications to external verification and data providers through one unified API contract.
              </p>
              <ul style={{ margin: 0, paddingLeft: "1.15rem", color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6 }}>
                <li>Header-based multi-tenant routing with reference-ID retries &amp; automatic vendor failover.</li>
                <li>20–40% external API cost reduction via primary-identifier response caching.</li>
                <li>Per-client &amp; per-provider billing, error logging, and unified Dev/UAT/Prod testing.</li>
              </ul>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
              {["Python", "Django", "DRF", "MySQL", "Docker", "JWT", "AES"].map((t) => (
                <span key={t} className="gel-chip font-mono" style={{ fontSize: "0.72rem" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Miniature API Playground */}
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
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
              <span className="font-mono" style={{ fontSize: "0.72rem", color: "#67e8f9" }}>
                POST /api/v2/verify · SANDBOX SIMULATION
              </span>
              <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>
                Synthetic data
              </span>
            </div>

            <pre
              className="font-mono"
              style={{
                margin: 0,
                padding: "0.65rem 0.8rem",
                borderRadius: "10px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                fontSize: "0.75rem",
                color: "#f4f5f7",
                overflowX: "auto"
              }}
            >
              {`{\n  "service": "identity_verification",\n  "environment": "sandbox",\n  "reference_id": "DEMO-1024"\n}`}
            </pre>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              <button
                type="button"
                onClick={runGatewaySimulation}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.42rem 0.8rem",
                  borderRadius: "8px",
                  border: "none",
                  background: "var(--accent)",
                  color: "#08090b",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  cursor: "pointer"
                }}
              >
                <Play size={12} />
                Send Request
              </button>

              <button
                type="button"
                onClick={() => setSimulateFailover((v) => !v)}
                aria-pressed={simulateFailover}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.4rem 0.72rem",
                  borderRadius: "8px",
                  border: `1px solid ${simulateFailover ? "#f59e0b" : "var(--border-strong)"}`,
                  background: simulateFailover ? "rgba(245, 158, 11, 0.14)" : "var(--surface)",
                  color: "var(--text-primary)",
                  fontSize: "0.73rem",
                  cursor: "pointer"
                }}
              >
                <ShieldAlert size={12} />
                Simulate Failover
              </button>

              <button
                type="button"
                onClick={() => setEnableCache((v) => !v)}
                aria-pressed={enableCache}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  padding: "0.4rem 0.72rem",
                  borderRadius: "8px",
                  border: `1px solid ${enableCache ? "#34d399" : "var(--border-strong)"}`,
                  background: enableCache ? "rgba(52, 211, 153, 0.14)" : "var(--surface)",
                  color: "var(--text-primary)",
                  fontSize: "0.73rem",
                  cursor: "pointer"
                }}
              >
                <Database size={12} />
                Enable Cache
              </button>
            </div>

            <div
              className="font-mono"
              style={{
                fontSize: "0.73rem",
                color: apiStatus === "done" ? "#34d399" : "#67e8f9",
                padding: "0.42rem 0.65rem",
                borderRadius: "8px",
                background: "var(--surface)"
              }}
            >
              Flow: {activeHop}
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
              {JSON.stringify(responsePayload, null, 2)}
            </pre>
          </div>
        </div>

        {/* PROJECT 02: CHITCHAT — REAL-TIME MESSAGING INFRASTRUCTURE */}
        <div
          style={{
            padding: "clamp(1.35rem, 3vw, 2.25rem)",
            borderRadius: "20px",
            border: "1px solid var(--border)",
            background: "var(--surface)",
            display: "flex",
            flexDirection: "column",
            gap: "1.1rem"
          }}
        >
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
            <div style={{ maxWidth: "66ch" }}>
              <div className="font-mono" style={{ fontSize: "0.74rem", color: "var(--accent)", marginBottom: "0.3rem" }}>
                02 · OPEN-SOURCE REAL-TIME SYSTEMS · CHITCHAT
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.55rem", margin: 0 }}>
                ChitChat — Real-Time Messaging Infrastructure
              </h3>
              <p style={{ margin: "0.45rem 0 0", color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.55 }}>
                Django-based messaging architecture exploring reliable event delivery: Daphne ASGI WebSockets, conversation membership checks, client message ID deduplication, transactional outbox events, Redis Streams, and Celery push workers.
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <a
                href="https://github.com/nikhilchandurkar/chat-app"
                target="_blank"
                rel="noopener noreferrer"
                className="gel-chip font-mono"
                style={{ fontSize: "0.76rem", textDecoration: "none" }}
              >
                Inspect Source
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <Link
                href="/projects/realtime-chat-app"
                className="gel-chip font-mono"
                style={{ fontSize: "0.76rem", textDecoration: "none" }}
              >
                Case Study
              </Link>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.85rem 1rem",
              borderRadius: "12px",
              border: "1px solid var(--border-strong)",
              background: "#08090b"
            }}
          >
            {[
              "Web & Mobile Clients",
              "Daphne ASGI",
              "Django Channels",
              "Message Service",
              "MySQL + Transactional Outbox",
              "Redis Streams",
              "Celery Workers",
              "WS & Push Delivery"
            ].map((node, i) => (
              <React.Fragment key={node}>
                {i > 0 && <span className="font-mono" style={{ color: "var(--text-secondary)", fontSize: "0.75rem" }}>→</span>}
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.72rem",
                    padding: "0.26rem 0.58rem",
                    borderRadius: "8px",
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    color: i === 4 || i === 5 ? "#67e8f9" : "var(--text-primary)"
                  }}
                >
                  {node}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
