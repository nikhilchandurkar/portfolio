"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Radio,
  FileSpreadsheet,
  ArrowRight,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

type WorkbenchTab = "gateway" | "chitchat" | "ocr";
type EndpointId = "kyc" | "credit" | "gst";
type DocKind = "bank" | "balance_sheet" | "pnl";

const ENDPOINTS: Record<
  EndpointId,
  { path: string; label: string; samplePayload: Record<string, unknown> }
> = {
  kyc: {
    path: "POST /v1/kyc/verify",
    label: "KYC Verify",
    samplePayload: {
      subject: "pan_verification",
      masked_id: "ABCDE****F",
      status: "verified"
    }
  },
  credit: {
    path: "POST /v1/credit/bureau",
    label: "Credit Bureau",
    samplePayload: {
      subject: "bureau_pull",
      report_format: "canonical_v1",
      status: "completed"
    }
  },
  gst: {
    path: "POST /v1/compliance/gst",
    label: "GST & MCA",
    samplePayload: {
      subject: "gst_compliance",
      filing_status: "active",
      status: "verified"
    }
  }
};

const DOC_SAMPLES: Record<
  DocKind,
  {
    label: string;
    stages: string[];
    output: Record<string, unknown>;
  }
> = {
  bank: {
    label: "Bank Statement PDF",
    stages: ["PDF Unlock", "PyMuPDF + OCR", "Balance Reconciliation", "Excel + JSON"],
    output: {
      document: "bank_statement",
      checks: ["opening_to_closing_reconciled", "upi_nach_cheque_tagged", "ews_flags_evaluated"],
      outputs: ["workbook.xlsx", "analytics.json"]
    }
  },
  balance_sheet: {
    label: "Balance Sheet",
    stages: ["Page Classify", "PaddleOCR Table", "Line-Item Normalize", "Structured JSON"],
    output: {
      document: "balance_sheet",
      sections: ["assets", "liabilities", "net_worth"],
      outputs: ["financials.xlsx", "normalized.json"]
    }
  },
  pnl: {
    label: "P&L Statement",
    stages: ["PDF Parse", "OCR Extraction", "Ratio Computation", "Celery Callback"],
    output: {
      document: "profit_and_loss",
      metrics: ["operating_revenue", "ebitda_margin", "net_surplus"],
      outputs: ["pnl_summary.xlsx", "summary.json"]
    }
  }
};

const GATEWAY_NODES = [
  "Client App",
  "JWT + AES Gate",
  "Identifier Cache",
  "Provider Router",
  "Canonical JSON"
];

/**
 * Interactive Backend Systems Workbench (replaces sci-fi 3D hologram).
 * Lets visitors simulate banking gateway routing/failover, test ChitChat WebSocket
 * idempotency retries, and inspect statement OCR pipelines.
 */
export function BackendWorkbench() {
  const [tab, setTab] = useState<WorkbenchTab>("gateway");

  // Gateway state
  const [endpoint, setEndpoint] = useState<EndpointId>("kyc");
  const [cacheEnabled, setCacheEnabled] = useState(true);
  const [simulateTimeout, setSimulateTimeout] = useState(false);
  const [activeHop, setActiveHop] = useState<number>(4);
  const [isRunning, setIsRunning] = useState(false);
  const [traceLog, setTraceLog] = useState<string[]>([
    "Gateway ready · multi-tenant header routing active",
    "Select cache/failover toggles and click Simulate Request"
  ]);
  const timerRef = useRef<number | null>(null);

  // ChitChat WS state
  const [wsMessages, setWsMessages] = useState<
    { id: string; text: string; status: "acked" | "deduped" }[]
  >([
    { id: "msg_9a1f", text: "Connected to Daphne ASGI /ws/chat/", status: "acked" },
    { id: "msg_9a2c", text: "MySQL outbox -> Redis Streams live", status: "acked" }
  ]);
  const [wsDraft, setWsDraft] = useState("");
  const [wsNote, setWsNote] = useState(
    "Every message carries a client_msg_id for safe retry deduplication."
  );

  // OCR state
  const [docKind, setDocKind] = useState<DocKind>("bank");

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const runGatewaySimulation = () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setIsRunning(true);
    setActiveHop(0);

    const ep = ENDPOINTS[endpoint];
    const logs: string[] = [`-> ${ep.path} (tenant: bank_demo)`];

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step === 1) {
        logs.push("✓ JWT verified · PII masked · AES payload validated");
      } else if (step === 2) {
        if (cacheEnabled) {
          logs.push("⚡ Identifier cache HIT — served from DB without vendor call");
          setActiveHop(4);
          setTraceLog([...logs, "✓ 200 OK · canonical response returned"]);
          if (timerRef.current !== null) window.clearInterval(timerRef.current);
          timerRef.current = null;
          setIsRunning(false);
          return;
        }
        logs.push("• Cache miss — forwarding to primary provider adapter");
      } else if (step === 3) {
        if (simulateTimeout) {
          logs.push("! Primary provider timeout — retrying via secondary fallback");
        } else {
          logs.push("✓ Primary provider responded — normalizing schema");
        }
      } else if (step >= 4) {
        logs.push("✓ 200 OK · logged to billing & error telemetry");
        setActiveHop(4);
        setTraceLog([...logs]);
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setIsRunning(false);
        return;
      }

      setActiveHop(step);
      setTraceLog([...logs]);
    }, 240);
  };

  const sendWsMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wsDraft.trim();
    if (!cleaned) return;
    const id = `msg_${Math.random().toString(16).slice(2, 6)}`;
    setWsMessages((prev) =>
      [...prev, { id, text: cleaned, status: "acked" as const }].slice(-4)
    );
    setWsDraft("");
    setWsNote(`Saved ${id} in MySQL + queued outbox event to Redis Streams.`);
  };

  const simulateWsRetry = () => {
    const last = wsMessages[wsMessages.length - 1];
    const id = last?.id ?? "msg_9a2c";
    setWsNote(
      `Retry received with existing client_msg_id (${id}) — deduplication skipped duplicate row insert.`
    );
    setWsMessages((prev) =>
      prev.map((m, i) => (i === prev.length - 1 ? { ...m, status: "deduped" as const } : m))
    );
  };

  const ep = ENDPOINTS[endpoint];
  const responseJson = cacheEnabled
    ? {
        status: "success",
        source: "identifier_cache",
        vendor_call: false,
        data: ep.samplePayload
      }
    : simulateTimeout
      ? {
          status: "success",
          provider_used: "secondary_fallback",
          failover_triggered: true,
          data: ep.samplePayload
        }
      : {
          status: "success",
          provider_used: "primary",
          failover_triggered: false,
          data: ep.samplePayload
        };

  const docSample = DOC_SAMPLES[docKind];

  return (
    <div
      className="gel-surface"
      style={{
        overflow: "hidden",
        display: "flex",
        flexDirection: "column"
      }}
    >
      {/* Window Bar + Mode Tabs */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.5rem",
          padding: "0.65rem 0.9rem",
          borderBottom: "1px solid var(--border)",
          background: "var(--surface)"
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
          <span
            className="font-mono"
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              color: "var(--accent)",
              letterSpacing: "0.04em"
            }}
          >
            INTERACTIVE SANDBOX
          </span>
        </div>

        <div style={{ display: "inline-flex", flexWrap: "wrap", gap: "0.28rem" }} role="tablist" aria-label="Backend system simulators">
          {(
            [
              { id: "gateway", label: "Banking Gateway", icon: <ShieldCheck size={12} aria-hidden="true" /> },
              { id: "chitchat", label: "ChitChat WS", icon: <Radio size={12} aria-hidden="true" /> },
              { id: "ocr", label: "Statement OCR", icon: <FileSpreadsheet size={12} aria-hidden="true" /> }
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.32rem",
                  padding: "0.28rem 0.62rem",
                  borderRadius: "8px",
                  border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
                  background: active ? "var(--accent-soft)" : "transparent",
                  color: active ? "var(--accent)" : "var(--text-secondary)",
                  fontSize: "0.71rem",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: BANKING & KYC API GATEWAY */}
      {tab === "gateway" && (
        <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.32rem" }}>
              {(Object.keys(ENDPOINTS) as EndpointId[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setEndpoint(key)}
                  className="font-mono"
                  style={{
                    padding: "0.26rem 0.58rem",
                    borderRadius: "7px",
                    border: `1px solid ${endpoint === key ? "var(--accent)" : "var(--border)"}`,
                    background: endpoint === key ? "var(--ink)" : "var(--surface)",
                    color: endpoint === key ? "var(--word)" : "var(--text-secondary)",
                    fontSize: "0.71rem",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  {ENDPOINTS[key].label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={runGatewaySimulation}
              className="btn-jelly font-mono"
              style={{ padding: "0.34rem 0.78rem", fontSize: "0.73rem", borderRadius: "8px" }}
            >
              {isRunning ? <RotateCcw size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
              <span>{isRunning ? "Routing..." : "Simulate Request"}</span>
            </button>
          </div>

          {/* Toggles */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            <button
              type="button"
              onClick={() => setCacheEnabled((v) => !v)}
              aria-pressed={cacheEnabled}
              className="gel-chip font-mono"
              style={{
                fontSize: "0.71rem",
                cursor: "pointer",
                borderColor: cacheEnabled ? "var(--accent)" : undefined,
                background: cacheEnabled ? "var(--accent-soft)" : undefined,
                color: cacheEnabled ? "var(--accent)" : undefined
              }}
            >
              <CheckCircle2 size={12} aria-hidden="true" />
              Identifier Cache: {cacheEnabled ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={() => {
                setSimulateTimeout((v) => !v);
                if (!simulateTimeout) setCacheEnabled(false);
              }}
              aria-pressed={simulateTimeout}
              className="gel-chip font-mono"
              style={{
                fontSize: "0.71rem",
                cursor: "pointer",
                borderColor: simulateTimeout ? "#f59e0b" : undefined,
                background: simulateTimeout ? "rgba(245, 158, 11, 0.12)" : undefined,
                color: simulateTimeout ? "#f59e0b" : undefined
              }}
            >
              <AlertTriangle size={12} aria-hidden="true" />
              Primary Vendor: {simulateTimeout ? "Timeout (Failover)" : "Healthy"}
            </button>
          </div>

          {/* Live Pipeline Nodes */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.3rem",
              padding: "0.62rem 0.72rem",
              borderRadius: "10px",
              border: "1px solid var(--border)",
              background: "var(--surface)"
            }}
          >
            {GATEWAY_NODES.map((node, idx) => {
              const skipped = cacheEnabled && idx === 3;
              const lit = !skipped && activeHop >= idx;
              return (
                <React.Fragment key={node}>
                  {idx > 0 && <ArrowRight size={11} style={{ color: "var(--text-secondary)" }} aria-hidden="true" />}
                  <span
                    className="font-mono"
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      padding: "0.18rem 0.48rem",
                      borderRadius: "6px",
                      border: `1px solid ${lit ? "var(--accent)" : "var(--border)"}`,
                      background: lit ? "var(--accent-soft)" : "transparent",
                      color: skipped
                        ? "var(--text-secondary)"
                        : lit
                          ? "var(--accent)"
                          : "var(--text-secondary)",
                      textDecoration: skipped ? "line-through" : "none",
                      opacity: skipped ? 0.55 : 1
                    }}
                  >
                    {node}
                  </span>
                </React.Fragment>
              );
            })}
          </div>

          {/* Trace Log + Canonical JSON */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "0.65rem" }}>
            <div
              className="font-mono"
              style={{
                padding: "0.65rem 0.75rem",
                borderRadius: "10px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                fontSize: "0.7rem",
                color: "var(--text-secondary)",
                display: "flex",
                flexDirection: "column",
                gap: "0.28rem"
              }}
            >
              <div style={{ color: "var(--text-primary)", fontWeight: 700, marginBottom: "0.1rem" }}>
                LIVE TRACE
              </div>
              {traceLog.map((line, i) => (
                <div key={i} style={{ color: i === traceLog.length - 1 ? "var(--accent)" : undefined }}>
                  {line}
                </div>
              ))}
            </div>

            <pre
              className="font-mono"
              style={{
                margin: 0,
                padding: "0.65rem 0.75rem",
                borderRadius: "10px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                fontSize: "0.69rem",
                color: "var(--text-primary)",
                overflowX: "auto",
                lineHeight: 1.45
              }}
            >
              {JSON.stringify(responseJson, null, 2)}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 2: CHITCHAT WEBSOCKET + OUTBOX */}
      {tab === "chitchat" && (
        <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
            <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--accent)", fontWeight: 700 }}>
              ws/chat/ · Daphne ASGI + MySQL Outbox + Redis Streams
            </span>
            <button
              type="button"
              onClick={simulateWsRetry}
              className="gel-chip font-mono"
              style={{ fontSize: "0.71rem", cursor: "pointer" }}
            >
              <RotateCcw size={12} aria-hidden="true" />
              Simulate Retry (same ID)
            </button>
          </div>

          <div
            style={{
              padding: "0.7rem",
              borderRadius: "10px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              display: "flex",
              flexDirection: "column",
              gap: "0.45rem"
            }}
          >
            {wsMessages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.42rem 0.65rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border)",
                  background: "var(--surface-raised)",
                  fontSize: "0.78rem"
                }}
              >
                <span style={{ color: "var(--text-primary)" }}>{msg.text}</span>
                <span className="font-mono" style={{ fontSize: "0.66rem", color: "var(--accent)", flexShrink: 0 }}>
                  {msg.id} · {msg.status}
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={sendWsMessage} style={{ display: "flex", gap: "0.45rem" }}>
            <input
              type="text"
              value={wsDraft}
              onChange={(e) => setWsDraft(e.target.value)}
              placeholder="Send a test WebSocket message..."
              aria-label="Send a test WebSocket message"
              style={{
                flex: 1,
                minWidth: 0,
                padding: "0.5rem 0.75rem",
                borderRadius: "8px",
                border: "1px solid var(--border-strong)",
                background: "var(--surface)",
                color: "var(--text-primary)",
                fontSize: "0.82rem"
              }}
            />
            <button type="submit" className="btn-jelly" style={{ padding: "0.5rem 0.85rem", fontSize: "0.8rem" }}>
              <Send size={13} aria-hidden="true" />
              Send
            </button>
          </form>

          <div className="font-mono" style={{ fontSize: "0.71rem", color: "var(--text-secondary)" }}>
            {wsNote}
          </div>
        </div>
      )}

      {/* TAB 3: STATEMENT OCR PIPELINE */}
      {tab === "ocr" && (
        <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
            {(Object.keys(DOC_SAMPLES) as DocKind[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setDocKind(key)}
                className="font-mono"
                style={{
                  padding: "0.28rem 0.62rem",
                  borderRadius: "8px",
                  border: `1px solid ${docKind === key ? "var(--accent)" : "var(--border)"}`,
                  background: docKind === key ? "var(--accent-soft)" : "var(--surface)",
                  color: docKind === key ? "var(--accent)" : "var(--text-secondary)",
                  fontSize: "0.71rem",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {DOC_SAMPLES[key].label}
              </button>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.32rem",
              padding: "0.62rem 0.72rem",
              borderRadius: "10px",
              border: "1px solid var(--border)",
              background: "var(--surface)"
            }}
          >
            {docSample.stages.map((st, idx) => (
              <React.Fragment key={st}>
                {idx > 0 && <ArrowRight size={11} style={{ color: "var(--text-secondary)" }} aria-hidden="true" />}
                <span
                  className="font-mono"
                  style={{
                    fontSize: "0.69rem",
                    fontWeight: 600,
                    padding: "0.18rem 0.5rem",
                    borderRadius: "6px",
                    border: "1px solid var(--accent)",
                    background: "var(--accent-soft)",
                    color: "var(--accent)"
                  }}
                >
                  {st}
                </span>
              </React.Fragment>
            ))}
          </div>

          <pre
            className="font-mono"
            style={{
              margin: 0,
              padding: "0.75rem",
              borderRadius: "10px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontSize: "0.7rem",
              color: "var(--text-primary)",
              overflowX: "auto",
              lineHeight: 1.48
            }}
          >
            {JSON.stringify(docSample.output, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
