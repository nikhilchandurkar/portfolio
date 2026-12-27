"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  Calendar,
  Cpu,
  Sparkles,
  RefreshCw,
  Globe,
  BarChart3,
  ShieldCheck,
  AlertTriangle,
  Activity
} from "lucide-react";
import type { ProjectItem } from "@/content/types";
import { Project3DStage } from "./Project3DStage";

const BANK_DATASETS = [
  {
    id: "quarter",
    label: "All Periods (12M)",
    avgEod: "₹24.6L",
    odUtil: "68%",
    turnover: "₹1.84 Cr",
    riskAlerts: "2 Nominal",
    curve: "M 6 58 C 36 46, 62 32, 92 38 C 122 44, 152 18, 184 22 C 216 26, 248 12, 280 18",
    note: "PostgreSQL aggregate + 50+ transaction filters cached via Redis (11ms)."
  },
  {
    id: "peak",
    label: "Q4 Overdraft Peak",
    avgEod: "₹11.2L",
    odUtil: "94%",
    turnover: "₹2.18 Cr",
    riskAlerts: "1 Utilization Spike",
    curve: "M 6 24 C 36 28, 62 44, 92 50 C 122 56, 152 52, 184 62 C 216 68, 248 58, 280 64",
    note: "EWS threshold evaluation detected >90% CC/OD limit drawdown window."
  },
  {
    id: "bounce",
    label: "Cheque Return Filter",
    avgEod: "₹16.8L",
    odUtil: "81%",
    turnover: "₹96.4L",
    riskAlerts: "EWS-04 Triggered",
    curve: "M 6 38 C 36 52, 62 42, 92 58 C 122 48, 152 62, 184 44 C 216 56, 248 48, 280 54",
    note: "Outward/inward return clusters surfaced via SQL bulk-insert rule engine."
  }
];

const EWS_RULES = [
  { code: "EWS-04", title: "Repeated Cheque / NACH Returns", state: "Alert", latency: "8ms" },
  { code: "EWS-11", title: "Cash Credit / OD Utilization > 90%", state: "Watch", latency: "6ms" },
  { code: "EWS-19", title: "GST vs Bank Statement Variance", state: "Clear", latency: "12ms" }
];

const GATEWAY_MODES = [
  {
    id: "primary",
    label: "Primary Nominal",
    hops: ["POST /api/verify", "Primary Adapter", "Canonical JSON"],
    latency: "44ms internal overhead",
    outcome: "Normalized payload returned via pooled connection; audit log stored."
  },
  {
    id: "failover",
    label: "Auto Failover",
    hops: ["Primary Timeout", "Reference Retry -> Fallback", "200 OK Resolved"],
    latency: "Zero client drop",
    outcome: "Automatic multi-vendor fallback engaged seamlessly using canonical schema."
  },
  {
    id: "cache",
    label: "Identifier Cache",
    hops: ["Identifier Key Lookup", "DB Response Reuse", "0 Vendor Calls"],
    latency: "~20–40% API cost reduction",
    outcome: "Repeated check served from database persistence without duplicate billing."
  }
];

const LEAF_SAMPLES = [
  {
    id: "tomato",
    name: "Tomato · Early Blight",
    code: "Tomato___Early_blight",
    confidence: "0.974",
    pct: 97,
    color: "#ea580c"
  },
  {
    id: "potato",
    name: "Potato · Late Blight",
    code: "Potato___Late_blight",
    confidence: "0.958",
    pct: 96,
    color: "#d97706"
  },
  {
    id: "healthy",
    name: "Apple · Healthy",
    code: "Apple___healthy",
    confidence: "0.991",
    pct: 99,
    color: "#16a34a"
  }
];

const OROSHINE_SLOTS = [
  { time: "10:00 AM", doctor: "Dr. Meera · Checkup" },
  { time: "11:30 AM", doctor: "Dr. Kapoor · Cleaning" },
  { time: "04:00 PM", doctor: "Dr. Nair · Aligners" }
];

const INITIAL_CHAT_ROOMS: Record<
  string,
  { author: string; text: string; time: string; self?: boolean }[]
> = {
  "#channels-ws": [
    { author: "Aarav", text: "Connected over Daphne ASGI ws/chat/", time: "16:22" },
    { author: "Nikhil", text: "Redis Streams + Celery workers are live.", time: "16:23", self: true }
  ],
  "#team-sync": [
    { author: "Riya", text: "Uploaded voice note (0:14) & sprint poll", time: "15:40" },
    { author: "Nikhil", text: "CI + Docker image rolled cleanly.", time: "15:42", self: true }
  ]
};

/**
 * Clean showcase visual cards tailored to each project's real artifact:
 * real live screenshots for client sites, crisp WebSocket simulator for ChitChat,
 * and interactive API/inference cards for backend & ML repositories.
 */
export function ProjectPreviewFrame({
  project,
  tall = false
}: {
  project: ProjectItem;
  tall?: boolean;
}) {
  const [showPhoto, setShowPhoto] = useState(false);
  const [activeRoom, setActiveRoom] = useState<string>("#channels-ws");
  const [rooms, setRooms] = useState(INITIAL_CHAT_ROOMS);
  const [draft, setDraft] = useState("");

  const [leafIdx, setLeafIdx] = useState(0);
  const [slotIdx, setSlotIdx] = useState(0);
  const [bankTab, setBankTab] = useState<"cashflow" | "ews">("cashflow");
  const [bankFilterIdx, setBankFilterIdx] = useState(0);
  const [gatewayModeIdx, setGatewayModeIdx] = useState(0);

  // 0a. Banking Analytical & Risk Intelligence Dashboard Simulator (generalized sample telemetry)
  if (project.id === "working-capital-risk-ews") {
    const view = BANK_DATASETS[bankFilterIdx] ?? BANK_DATASETS[0];
    return (
      <div className="bezel-outer">
        <div
          className="bezel-inner"
          aria-label="Interactive banking analytical and EWS dashboard preview"
          style={{
            overflow: "hidden",
            minHeight: tall ? "345px" : "295px",
            display: "flex",
            flexDirection: "column"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
              padding: "0.62rem 0.95rem",
              borderBottom: "1px solid var(--border)",
              background: "var(--surface)"
            }}
          >
            <span className="font-mono" style={{ fontSize: "0.71rem", fontWeight: 700, color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: "0.38rem" }}>
              <BarChart3 size={13} aria-hidden="true" />
              BANK ANALYTICS &amp; EWS · SAMPLE UI
            </span>
            <div style={{ display: "inline-flex", gap: "0.3rem" }}>
              {(
                [
                  { id: "cashflow", label: "Cashflow (50+ Filters)" },
                  { id: "ews", label: "EWS Rules" }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBankTab(tab.id)}
                  className="gel-chip"
                  style={{
                    fontSize: "0.68rem",
                    padding: "0.18rem 0.56rem",
                    cursor: "pointer",
                    background: bankTab === tab.id ? "var(--ink)" : undefined,
                    color: bankTab === tab.id ? "var(--word)" : undefined
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {bankTab === "cashflow" ? (
            <div style={{ padding: "0.95rem 1.05rem", display: "flex", flexDirection: "column", gap: "0.78rem", flex: 1 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                {BANK_DATASETS.map((ds, idx) => (
                  <button
                    key={ds.id}
                    type="button"
                    onClick={() => setBankFilterIdx(idx)}
                    className="gel-chip"
                    style={{
                      fontSize: "0.7rem",
                      padding: "0.2rem 0.58rem",
                      cursor: "pointer",
                      borderColor: bankFilterIdx === idx ? "var(--accent)" : undefined,
                      background: bankFilterIdx === idx ? "var(--accent-soft)" : undefined,
                      color: bankFilterIdx === idx ? "var(--accent)" : undefined
                    }}
                  >
                    {ds.label}
                  </button>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.55rem" }}>
                {[
                  { label: "Avg EOD Bal", val: view.avgEod },
                  { label: "OD Utilization", val: view.odUtil },
                  { label: "Credit Turnover", val: view.turnover }
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    style={{
                      padding: "0.55rem 0.65rem",
                      borderRadius: "12px",
                      border: "1px solid var(--border)",
                      background: "var(--surface)"
                    }}
                  >
                    <div style={{ fontSize: "0.66rem", color: "var(--text-secondary)" }}>{kpi.label}</div>
                    <div className="font-mono" style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "0.15rem" }}>
                      {kpi.val}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  borderRadius: "14px",
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                  padding: "0.65rem 0.8rem"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.69rem", color: "var(--text-secondary)", marginBottom: "0.3rem" }}>
                  <span>EOD Cashflow Trajectory</span>
                  <span className="font-mono" style={{ color: "var(--accent)", fontWeight: 700 }}>{view.riskAlerts}</span>
                </div>
                <svg viewBox="0 0 286 76" width="100%" height="72" aria-hidden="true">
                  <path d={view.curve} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
                  {view.note}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ padding: "0.95rem 1.05rem", display: "flex", flexDirection: "column", gap: "0.6rem", flex: 1 }}>
              {EWS_RULES.map((rule) => (
                <div
                  key={rule.code}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.6rem",
                    padding: "0.62rem 0.78rem",
                    borderRadius: "14px",
                    border: "1px solid var(--border)",
                    background: "var(--surface)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", minWidth: 0 }}>
                    <AlertTriangle size={14} style={{ color: rule.state === "Alert" ? "#ef4444" : "var(--accent)", flexShrink: 0 }} aria-hidden="true" />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-primary)" }}>{rule.title}</div>
                      <div className="font-mono" style={{ fontSize: "0.67rem", color: "var(--text-secondary)" }}>
                        {rule.code} · SQL Rule · {rule.latency}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono gel-chip" style={{ fontSize: "0.66rem", padding: "0.14rem 0.5rem" }}>
                    {rule.state}
                  </span>
                </div>
              ))}
              <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)", marginTop: "auto" }}>
                Sample generalized banking EWS output (Celery workers + PostgreSQL rules).
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 0b. Central KYC & Multi-Provider Failover Gateway Simulator
  if (project.id === "central-kyc-data-platform") {
    const mode = GATEWAY_MODES[gatewayModeIdx] ?? GATEWAY_MODES[0];
    return (
      <div className="bezel-outer">
        <div
          className="bezel-inner"
          aria-label="Interactive multi-provider verification gateway simulator"
          style={{
            overflow: "hidden",
            minHeight: tall ? "345px" : "295px",
            display: "flex",
            flexDirection: "column"
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
              padding: "0.62rem 0.95rem",
              borderBottom: "1px solid var(--border)",
              background: "var(--surface)"
            }}
          >
            <span className="font-mono" style={{ fontSize: "0.71rem", fontWeight: 700, color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: "0.38rem" }}>
              <ShieldCheck size={13} aria-hidden="true" />
              GATEWAY ROUTER · 208 API ROUTES
            </span>
            <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>
              PaddleOCR ~1s/pg
            </span>
          </div>

          <div style={{ padding: "0.95rem 1.05rem", display: "flex", flexDirection: "column", gap: "0.82rem", flex: 1 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
              {GATEWAY_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setGatewayModeIdx(idx)}
                  className="gel-chip"
                  style={{
                    fontSize: "0.7rem",
                    padding: "0.22rem 0.6rem",
                    cursor: "pointer",
                    background: gatewayModeIdx === idx ? "var(--ink)" : undefined,
                    color: gatewayModeIdx === idx ? "var(--word)" : undefined
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div
              style={{
                padding: "0.78rem",
                borderRadius: "14px",
                border: "1px solid var(--border)",
                background: "var(--surface)",
                display: "flex",
                flexDirection: "column",
                gap: "0.55rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.73rem" }}>
                <span style={{ fontWeight: 700, color: "var(--text-primary)", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <Activity size={13} style={{ color: "var(--accent)" }} aria-hidden="true" />
                  Request Trace
                </span>
                <span className="font-mono" style={{ color: "var(--accent)", fontWeight: 700 }}>
                  {mode.latency}
                </span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.35rem" }}>
                {mode.hops.map((hop, idx) => (
                  <React.Fragment key={hop}>
                    {idx > 0 && (
                      <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>-&gt;</span>
                    )}
                    <span
                      className="font-mono"
                      style={{
                        fontSize: "0.69rem",
                        fontWeight: 600,
                        padding: "0.2rem 0.52rem",
                        borderRadius: "9999px",
                        border: "1px solid var(--accent)",
                        background: "var(--accent-soft)",
                        color: "var(--accent)"
                      }}
                    >
                      {hop}
                    </span>
                  </React.Fragment>
                ))}
              </div>

              <div style={{ fontSize: "0.77rem", color: "var(--text-secondary)", lineHeight: 1.45 }}>
                {mode.outcome}
              </div>
            </div>

            <div
              className="font-mono"
              style={{
                marginTop: "auto",
                padding: "0.55rem 0.72rem",
                borderRadius: "12px",
                border: "1px dashed var(--border-strong)",
                fontSize: "0.68rem",
                color: "var(--text-secondary)"
              }}
            >
              AES Encrypted · JWT Auth · PII-Masked Secure File URLs (No base64 bloat)
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 1. ChitChat Interactive WebSocket UI + Auth Screenshot Toggle
  if (project.id === "realtime-chat-app") {
    const messages = rooms[activeRoom] ?? [];
    const sendMockMessage = (e: React.FormEvent) => {
      e.preventDefault();
      const text = draft.trim();
      if (!text) return;
      setRooms((prev) => ({
        ...prev,
        [activeRoom]: [
          ...(prev[activeRoom] ?? []),
          { author: "You", text, time: "now", self: true }
        ].slice(-4)
      }));
      setDraft("");
    };

    return (
      <div
        className="gel-surface"
        style={{
          overflow: "hidden",
          minHeight: tall ? "340px" : "295px",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.5rem",
            padding: "0.55rem 0.9rem",
            borderBottom: "1px solid var(--border)",
            background: "color-mix(in srgb, var(--surface-muted) 65%, transparent)"
          }}
        >
          <span className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, color: "#16a34a" }}>
            ● ws/chat/ · Daphne ASGI
          </span>
          {project.image && (
            <button
              type="button"
              onClick={() => setShowPhoto((p) => !p)}
              className="gel-chip"
              style={{ fontSize: "0.68rem", padding: "0.16rem 0.55rem", cursor: "pointer" }}
            >
              <RefreshCw size={11} aria-hidden="true" />
              {showPhoto ? "Live UI Sim" : "Sign-In Shot"}
            </button>
          )}
        </div>

        {showPhoto && project.image ? (
          <div style={{ flex: 1, overflow: "hidden", maxHeight: tall ? "340px" : "250px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
            />
          </div>
        ) : (
          <div
            style={{
              position: "relative",
              flex: 1,
              display: "grid",
              gridTemplateColumns: "minmax(94px, 0.34fr) minmax(0, 0.66fr)",
              minHeight: tall ? "290px" : "250px",
              background: "radial-gradient(circle at 85% 20%, rgba(22, 163, 74, 0.08), transparent 55%)"
            }}
          >
            <div
              style={{
                borderRight: "1px solid var(--border)",
                background: "color-mix(in srgb, var(--surface-raised) 76%, transparent)",
                padding: "0.7rem 0.5rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.35rem"
              }}
            >
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#15803d", paddingInline: "0.35rem" }}>
                ChitChat · WS
              </div>
              {Object.keys(rooms).map((room) => (
                <button
                  key={room}
                  type="button"
                  onClick={() => setActiveRoom(room)}
                  style={{
                    textAlign: "left",
                    border: 0,
                    borderRadius: "9999px",
                    padding: "0.36rem 0.5rem",
                    fontSize: "0.74rem",
                    fontWeight: activeRoom === room ? 700 : 500,
                    background: activeRoom === room ? "rgba(22, 163, 74, 0.16)" : "transparent",
                    color: activeRoom === room ? "#15803d" : "var(--text-secondary)",
                    cursor: "pointer"
                  }}
                >
                  {room}
                </button>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "0.75rem",
                gap: "0.55rem"
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "0.42rem" }}>
                {messages.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      alignSelf: m.self ? "flex-end" : "flex-start",
                      maxWidth: "88%",
                      padding: "0.45rem 0.72rem",
                      borderRadius: "18px",
                      fontSize: "0.75rem",
                      background: m.self ? "#15803d" : "color-mix(in srgb, var(--surface-raised) 90%, transparent)",
                      color: m.self ? "#ffffff" : "var(--text-primary)",
                      boxShadow: m.self
                        ? "inset 0 2px 3px rgba(255,255,255,0.35), 0 4px 10px rgba(21,128,61,0.22)"
                        : "inset 0 1.5px 2px rgba(255,255,255,0.6), 0 4px 10px rgba(0,0,0,0.05)"
                    }}
                  >
                    <div style={{ fontSize: "0.62rem", opacity: 0.78 }}>{m.author}</div>
                    {m.text}
                  </div>
                ))}
              </div>

              <form onSubmit={sendMockMessage} style={{ display: "flex", gap: "0.35rem" }}>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Try a test message..."
                  aria-label="Send test preview message in ChitChat UI"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    fontSize: "0.75rem",
                    padding: "0.42rem 0.75rem",
                    borderRadius: "9999px",
                    border: "1px solid var(--border-strong)",
                    background: "var(--surface-raised)",
                    color: "var(--text-primary)"
                  }}
                />
                <button
                  type="submit"
                  aria-label="Send preview message"
                  className="btn-jelly"
                  style={{ width: "32px", height: "32px", padding: 0, background: "#15803d" }}
                >
                  <Send size={13} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. Grace Ville & 3. Tushar T-Shirts: Lead directly with clean authentic live website showcases
  if ((project.id === "graceville-freelance" || project.id === "tushar-tshirts-freelance") && project.image) {
    const domain =
      project.id === "graceville-freelance"
        ? "graceville-zeta.vercel.app"
        : "tushar-t-shirts.vercel.app";

    return (
      <div
        className="gel-surface"
        style={{
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0.52rem 0.9rem",
            borderBottom: "1px solid var(--border)",
            background: "color-mix(in srgb, var(--surface-muted) 70%, transparent)"
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: "0.72rem",
              fontWeight: 600,
              color: "var(--text-secondary)",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem"
            }}
          >
            <Globe size={12} style={{ color: "var(--accent)" }} aria-hidden="true" />
            {domain}
          </span>
          <span className="font-mono" style={{ fontSize: "0.68rem", color: "#16a34a", fontWeight: 700 }}>
            Live Client Site
          </span>
        </div>

        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 10",
            maxHeight: tall ? "340px" : "255px",
            overflow: "hidden",
            background: "var(--surface-muted)"
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              display: "block"
            }}
          />
        </div>
      </div>
    );
  }

  // 4. Plant Disease Classifier: Real-time 3D Neural Lattice + Interactive Inference Testbed
  if (project.id === "plant-disease-classifier") {
    const sample = LEAF_SAMPLES[leafIdx];
    return (
      <div
        aria-label="Interactive ResNet50 prediction API preview"
        className="gel-surface"
        style={{
          position: "relative",
          overflow: "hidden",
          padding: tall ? "1.35rem" : "1.1rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
          minHeight: tall ? "260px" : "265px"
        }}
      >
        <Project3DStage variant="plant-ml" accentColor={sample.color} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
          <span className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "0.35rem", color: sample.color }}>
            <Cpu size={13} aria-hidden="true" />
            POST /api/predict · ResNet50 CNN
          </span>
          <span className="gel-chip" style={{ fontSize: "0.68rem" }}>38 classes</span>
        </div>

        <div style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
          {LEAF_SAMPLES.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLeafIdx(i)}
              className="gel-chip"
              style={{
                borderColor: leafIdx === i ? item.color : undefined,
                background: leafIdx === i ? "var(--ink)" : undefined,
                color: leafIdx === i ? "var(--word)" : undefined,
                fontSize: "0.73rem",
                cursor: "pointer"
              }}
            >
              {item.name}
            </button>
          ))}
        </div>

        <div
          style={{
            position: "relative",
            zIndex: 1,
            padding: "0.8rem",
            borderRadius: "18px",
            border: "1px solid var(--border)",
            background: "color-mix(in srgb, var(--surface-raised) 88%, transparent)",
            backdropFilter: "blur(8px)",
            display: "flex",
            flexDirection: "column",
            gap: "0.45rem"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.8rem" }}>
            <strong style={{ color: "var(--text-primary)" }}>{sample.name}</strong>
            <span className="font-mono" style={{ fontWeight: 700, color: sample.color }}>
              {sample.pct}% confidence
            </span>
          </div>
          <div style={{ height: "6px", borderRadius: "9999px", background: "var(--surface-muted)", overflow: "hidden" }}>
            <div style={{ width: `${sample.pct}%`, height: "100%", background: sample.color, transition: "width 280ms ease" }} />
          </div>
          <pre
            className="font-mono"
            style={{ margin: 0, fontSize: "0.7rem", color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.4 }}
          >
            {`{\n  "prediction": "${sample.code}",\n  "confidence": ${sample.confidence},\n  "tensor": [1, 3, 224, 224]\n}`}
          </pre>
        </div>
      </div>
    );
  }

  // 5. Asha Infinity Global: Import & Export Corporate Web + SEO Preview
  if (project.id === "asha-infinity-global") {
    return (
      <div
        aria-label="Asha Infinity Global import and export website preview"
        className="gel-surface"
        style={{
          position: "relative",
          overflow: "hidden",
          padding: tall ? "1.35rem" : "1.1rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "0.75rem",
          minHeight: tall ? "250px" : "255px",
          background: "radial-gradient(circle at 90% 10%, var(--accent-soft), transparent 55%)"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
          <span className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "0.35rem", color: "var(--accent)" }}>
            <Globe size={13} aria-hidden="true" />
            ashainfinityglobal.com
          </span>
          <span className="gel-chip" style={{ fontSize: "0.68rem", color: "#34d399" }}>
            <ShieldCheck size={11} aria-hidden="true" /> SSL &amp; SEO Live
          </span>
        </div>

        <div
          style={{
            padding: "0.85rem",
            borderRadius: "16px",
            border: "1px solid var(--border)",
            background: "color-mix(in srgb, var(--surface-raised) 90%, transparent)",
            display: "flex",
            flexDirection: "column",
            gap: "0.45rem"
          }}
        >
          <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Connecting Indian Products with Global Markets
          </div>
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: 1.45 }}>
            Global trading, export &amp; import house based in Nagpur, India.
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginTop: "0.2rem" }}>
            {["Agri Produce", "Food & FMCG", "Electrical Equipment", "Utility Hardware"].map((cat) => (
              <span key={cat} className="gel-chip font-mono" style={{ fontSize: "0.68rem" }}>
                {cat}
              </span>
            ))}
          </div>
        </div>

        <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
          Custom Domain DNS · HTTPS · OpenGraph &amp; Search Indexing
        </div>
      </div>
    );
  }

  // 6. Oroshine Dental Clinic: Clean Static Site & Email Inquiry Preview
  const slot = OROSHINE_SLOTS[slotIdx] ?? OROSHINE_SLOTS[0];
  return (
    <div
      aria-label="Interactive clinic inquiry preview"
      className="gel-surface"
      style={{
        position: "relative",
        overflow: "hidden",
        padding: tall ? "1.35rem" : "1.1rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        minHeight: tall ? "250px" : "255px",
        background: "radial-gradient(circle at 90% 10%, var(--accent-soft), transparent 55%)"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
        <span className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "0.35rem", color: "var(--accent)" }}>
          <Calendar size={13} aria-hidden="true" />
          oroshine-dental.pages.dev
        </span>
        <span className="gel-chip" style={{ fontSize: "0.68rem", color: "#34d399" }}>
          <Sparkles size={11} aria-hidden="true" /> Email Inquiry
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(105px, 1fr))", gap: "0.45rem" }}>
        {OROSHINE_SLOTS.map((s, i) => (
          <button
            key={s.time}
            type="button"
            onClick={() => setSlotIdx(i)}
            className="gel-chip"
            style={{
              flexDirection: "column",
              alignItems: "flex-start",
              borderRadius: "18px",
              padding: "0.55rem 0.7rem",
              background: slotIdx === i ? "var(--ink)" : undefined,
              color: slotIdx === i ? "var(--word)" : undefined,
              cursor: "pointer"
            }}
          >
            <span style={{ fontSize: "0.78rem", fontWeight: 700 }}>{s.time}</span>
            <span style={{ fontSize: "0.68rem", opacity: 0.78 }}>{s.doctor}</span>
          </button>
        ))}
      </div>

      <div
        style={{
          padding: "0.75rem",
          borderRadius: "18px",
          border: "1px solid var(--border)",
          background: "color-mix(in srgb, var(--surface-raised) 88%, transparent)",
          display: "flex",
          flexDirection: "column",
          gap: "0.35rem"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.76rem", fontWeight: 600 }}>
          <CheckCircle2 size={14} style={{ color: "#34d399" }} aria-hidden="true" />
          Appointment request sent · {slot.time} ({slot.doctor})
        </div>
        <pre className="font-mono" style={{ margin: 0, fontSize: "0.7rem", color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word", lineHeight: 1.4 }}>
          {`{\n  "status": "sent",\n  "channel": "cloudflare_email_fn",\n  "clinic": "OroShine Dental Care"\n}`}
        </pre>
      </div>
    </div>
  );
}
