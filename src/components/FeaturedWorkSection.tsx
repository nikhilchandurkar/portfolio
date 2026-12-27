"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Database, Play, ShieldAlert, Zap } from "lucide-react";

const SAMPLE_STATEMENTS = [
  {
    id: "sme-current",
    label: "SME Current Account (12 mo · 999 txns)",
    opening: "₹2,02,495.57",
    closing: "₹2,91,822.95",
    credits: "₹49,44,350.48",
    debits: "₹48,55,023.10",
    emi: "₹16,026.71",
    sheets: "30 Excel Tabs · RECONCILED",
    flags: ["ROUND_FIGURE_CREDITS", "CHECK_OTHERS_CREDITS"]
  },
  {
    id: "retail-savings",
    label: "Retail Savings (12 mo · 302 txns)",
    opening: "₹91,518.38",
    closing: "₹46,888.23",
    credits: "₹7,54,829.50",
    debits: "₹7,99,459.65",
    emi: "₹11,450.00",
    sheets: "30 Excel Tabs · RECONCILED",
    flags: ["CLEAN_CASHFLOW", "ZERO_CIRCULAR_TXNS"]
  }
];

const BSA_STEPS = ["Sample PDF", "Extraction", "Validation", "Reconciliation", "30-Sheet Analytics"];

/**
 * Featured Engineering Work (Section 05):
 * 01: Financial Data API Gateway with live miniature interactive API Playground.
 * 02: In-House Bank Statement Analyzer (BSA) with animated 5-stage pipeline & Excel/JSON output.
 */
export function FeaturedWorkSection() {
  // Interactive API Gateway Playground state
  const [simulateFailover, setSimulateFailover] = useState(false);
  const [enableCache, setEnableCache] = useState(false);
  const [apiStatus, setApiStatus] = useState<"idle" | "running" | "done">("idle");
  const [activeHop, setActiveHop] = useState<string>("Ready");

  // Interactive BSA Demo state
  const [sampleIdx, setSampleIdx] = useState(0);
  const [bsaStep, setBsaStep] = useState<number>(4);
  const bsaTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (bsaTimerRef.current !== null) window.clearInterval(bsaTimerRef.current);
    };
  }, []);

  const runGatewaySimulation = () => {
    setApiStatus("running");
    setActiveHop("Gateway → Auth & Header Routing");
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

  const runBsaPipeline = (idx: number) => {
    setSampleIdx(idx);
    if (bsaTimerRef.current !== null) window.clearInterval(bsaTimerRef.current);
    let step = 0;
    setBsaStep(0);
    bsaTimerRef.current = window.setInterval(() => {
      step += 1;
      setBsaStep(step);
      if (step >= BSA_STEPS.length - 1 && bsaTimerRef.current !== null) {
        window.clearInterval(bsaTimerRef.current);
        bsaTimerRef.current = null;
      }
    }, 280);
  };

  const currentSample = SAMPLE_STATEMENTS[sampleIdx];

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
            Experience the systems live.
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1rem", marginTop: "0.5rem", maxWidth: "60ch" }}>
            Production fintech architectures generalized to respect confidentiality. Interactive controls below use synthetic data to illustrate real routing and pipeline behavior.
          </p>
        </div>

        {/* PROJECT 01: FINANCIAL DATA API GATEWAY + MINIATURE PLAYGROUND */}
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
                01 · PRODUCTION GATEWAY · 161+ APIS
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.65rem", margin: 0 }}>
                Financial Data &amp; KYC API Gateway
              </h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.6 }}>
                Unified Django/DRF gateway routing KYC, MCA/GST, Litigation/BGV, Credit Bureau, and async analyzer requests across 3–7 banks per shared endpoint.
              </p>
              <ul style={{ margin: 0, paddingLeft: "1.15rem", color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6 }}>
                <li>Multi-tenant header routing with reference-ID timeout retries &amp; secondary failover.</li>
                <li>20–40% external vendor cost reduction via primary-identifier DB caching.</li>
                <li>Dual-sided client/vendor billing, centralized error logs &amp; weekly usage email reports.</li>
              </ul>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", alignItems: "center" }}>
              {["Python", "Django", "DRF", "MySQL", "Docker", "JWT", "AES"].map((t) => (
                <span key={t} className="gel-chip font-mono" style={{ fontSize: "0.72rem" }}>
                  {t}
                </span>
              ))}
              <Link
                href="/experience"
                style={{
                  display: "none"
                }}
              />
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

        {/* PROJECT 02: IN-HOUSE BANK STATEMENT ANALYZER */}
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
            <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              <div className="font-mono" style={{ fontSize: "0.74rem", color: "#34d399" }}>
                02 · WORKING CAPITAL &amp; OCR · 100% RECONCILED
              </div>
              <h3 style={{ fontFamily: "var(--font-display), sans-serif", fontSize: "1.65rem", margin: 0 }}>
                In-House Bank Statement Analyzer (BSA)
              </h3>
              <p style={{ margin: 0, color: "var(--text-secondary)", fontSize: "0.94rem", lineHeight: 1.6 }}>
                Parses password-protected &amp; multi-bank PDFs into 30-sheet Excel workbooks (ABB/EOD balances, cash flow, AML, UPI/NACH/cheque) and JSON within minutes.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginTop: "0.25rem" }}>
                {SAMPLE_STATEMENTS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => runBsaPipeline(idx)}
                    className="font-mono"
                    style={{
                      padding: "0.4rem 0.75rem",
                      borderRadius: "8px",
                      border: `1px solid ${sampleIdx === idx ? "var(--accent)" : "var(--border-strong)"}`,
                      background: sampleIdx === idx ? "var(--accent-soft)" : "var(--surface-raised)",
                      color: "var(--text-primary)",
                      fontSize: "0.73rem",
                      cursor: "pointer"
                    }}
                  >
                    <Zap size={11} style={{ marginRight: "0.3rem", verticalAlign: "middle" }} />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {["Python", "Celery", "Redis", "PostgreSQL", "PaddleOCR", "Excel + JSON"].map((t) => (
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
              gap: "0.85rem"
            }}
          >
            {/* 5-Stage Pipeline Stepper */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              {BSA_STEPS.map((st, idx) => {
                const done = idx <= bsaStep;
                return (
                  <span
                    key={st}
                    className="font-mono"
                    style={{
                      fontSize: "0.7rem",
                      padding: "0.26rem 0.55rem",
                      borderRadius: "6px",
                      border: `1px solid ${done ? "#34d399" : "var(--border)"}`,
                      background: done ? "rgba(52, 211, 153, 0.12)" : "transparent",
                      color: done ? "#34d399" : "var(--text-secondary)"
                    }}
                  >
                    {done ? "✓ " : ""}{st}
                  </span>
                );
              })}
            </div>

            {/* Output Summary Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "0.6rem"
              }}
            >
              <div style={{ padding: "0.65rem", borderRadius: "10px", background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>TOTAL CREDITS</div>
                <div className="font-mono" style={{ fontSize: "1rem", fontWeight: 700, color: "#34d399" }}>{currentSample.credits}</div>
              </div>
              <div style={{ padding: "0.65rem", borderRadius: "10px", background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>TOTAL DEBITS</div>
                <div className="font-mono" style={{ fontSize: "1rem", fontWeight: 700, color: "#f4f5f7" }}>{currentSample.debits}</div>
              </div>
              <div style={{ padding: "0.65rem", borderRadius: "10px", background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>OPEN → CLOSE</div>
                <div className="font-mono" style={{ fontSize: "0.85rem", fontWeight: 600, color: "#67e8f9" }}>
                  {currentSample.opening} → {currentSample.closing}
                </div>
              </div>
              <div style={{ padding: "0.65rem", borderRadius: "10px", background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>DETECTED EMI</div>
                <div className="font-mono" style={{ fontSize: "0.95rem", fontWeight: 600, color: "#a78bfa" }}>{currentSample.emi}</div>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="font-mono" style={{ fontSize: "0.73rem", color: "#34d399", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                <CheckCircle2 size={14} />
                {currentSample.sheets}
              </span>
              <span className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
                Flags: {currentSample.flags.join(" · ")}
              </span>
            </div>
          </div>
        </div>

        {/* PROJECT 03: CHITCHAT — REAL-TIME MESSAGING INFRASTRUCTURE */}
        <div
          style={{
            marginTop: "1.75rem",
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
                03 · OPEN-SOURCE REAL-TIME SYSTEMS · CHITCHAT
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
