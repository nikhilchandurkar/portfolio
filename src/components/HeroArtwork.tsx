"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useAtmosphere } from "./AtmosphereProvider";
import { HeroSculpture } from "./HeroSculpture";
import { WeatherLayer } from "./WeatherLayer";

/**
 * Theme-specific original hero artwork.
 * Each of the 10 themes renders a distinct structural illustration or interactive diagram
 * that remains legible even in monochrome.
 */
export function HeroArtwork() {
  const { atmosphere } = useAtmosphere();
  const [workshopSplit, setWorkshopSplit] = useState(false);
  const [copperPaused, setCopperPaused] = useState(false);
  const [lodgeOffset, setLodgeOffset] = useState(0);

  useEffect(() => {
    if (atmosphere.timeBand !== "mountain-lodge" || atmosphere.prefersReducedMotion || atmosphere.qualityPreference === "low") {
      return;
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 14;
      setLodgeOffset(nx);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [atmosphere.timeBand, atmosphere.prefersReducedMotion, atmosphere.qualityPreference]);

  const band = atmosphere.timeBand;

  return (
    <div style={{ position: "relative", width: "100%", overflow: "hidden" }}>
      <WeatherLayer />

      {/* 01 — SWISS GRID: Request branching into 3 outcomes */}
      {band === "swiss-grid" && (
        <div
          style={{
            border: "1px solid var(--border-strong)",
            background: "var(--surface-raised)",
            padding: "1.25rem"
          }}
        >
          <div className="font-mono" style={{ fontSize: "0.7rem", color: "var(--text-secondary)", marginBottom: "0.75rem", letterSpacing: "0.06em" }}>
            FIG 01 · REQUEST OUTCOME ROUTING
          </div>
          <svg viewBox="0 0 420 220" width="100%" style={{ display: "block" }} role="img" aria-label="Diagram of one request branching into sample, cached, and provider outcomes">
            <rect x="8" y="86" width="112" height="48" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
            <text x="64" y="114" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-mono), monospace">
              1 Request
            </text>

            {/* Branching lines */}
            <path className="swiss-path" d="M 120 110 L 185 110 L 185 36 L 245 36" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <path className="swiss-path" d="M 120 110 L 245 110" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" />
            <path className="swiss-path" d="M 185 110 L 185 184 L 245 184" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" />

            <rect x="245" y="14" width="165" height="44" fill="var(--accent)" />
            <text x="327" y="40" textAnchor="middle" fill="var(--accent-contrast)" fontSize="12" fontWeight="600" fontFamily="var(--font-mono), monospace">
              01 · Provider call
            </text>

            <rect x="245" y="88" width="165" height="44" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="327" y="114" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="500" fontFamily="var(--font-mono), monospace">
              02 · Eligible cache
            </text>

            <rect x="245" y="162" width="165" height="44" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="327" y="188" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="500" fontFamily="var(--font-mono), monospace">
              03 · Sample response
            </text>
          </svg>
        </div>
      )}

      {/* 02 — NIGHT TRANSIT: Illuminated route start & station map */}
      {band === "night-transit" && (
        <div
          className="gel-surface"
          style={{ padding: "1.35rem" }}
        >
          <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--accent)", marginBottom: "0.85rem" }}>
            ROUTE A · ORIGIN TO STATIONS
          </div>
          <svg viewBox="0 0 380 230" width="100%" style={{ display: "block" }} role="img" aria-label="Night transit schematic route linking origin to Work, Writing, and Contact">
            <path d="M 48 26 L 48 204" stroke="var(--border-strong)" strokeWidth="3" fill="none" />
            <path d="M 48 26 L 48 118 L 160 118" stroke="var(--accent)" strokeWidth="3" fill="none" />
            <path d="M 48 118 L 48 188 L 160 188" stroke="var(--border-strong)" strokeWidth="2.5" fill="none" />

            <circle cx="48" cy="36" r="8" fill="var(--accent)" />
            <text x="72" y="40" fill="var(--text-primary)" fontSize="13" fontWeight="600">Origin · Hero</text>

            <circle cx="48" cy="118" r="7" fill="var(--accent)" />
            <circle cx="160" cy="118" r="7" fill="var(--accent)" />
            <text x="180" y="122" fill="var(--text-primary)" fontSize="13" fontWeight="600">Cost Tracker &amp; Work</text>

            <circle cx="48" cy="188" r="6" fill="var(--page-bg)" stroke="var(--accent)" strokeWidth="2.5" />
            <circle cx="160" cy="188" r="6" fill="var(--page-bg)" stroke="var(--border-strong)" strokeWidth="2" />
            <text x="180" y="192" fill="var(--text-secondary)" fontSize="12.5">Personal Builds · Writing · Contact</text>
          </svg>
        </div>
      )}

      {/* 03 — NEWSPRINT: Ruled editorial figure plate */}
      {band === "newsprint" && (
        <figure
          style={{
            margin: 0,
            border: "1px solid var(--border-strong)",
            background: "var(--surface-raised)",
            padding: "1.2rem"
          }}
        >
          <svg viewBox="0 0 420 200" width="100%" style={{ display: "block", borderBottom: "1px solid var(--border)" }} role="img" aria-label="Editorial architecture figure showing request path from client to records">
            <line x1="20" y1="36" x2="400" y2="36" stroke="var(--border)" strokeWidth="1" />
            <line x1="20" y1="164" x2="400" y2="164" stroke="var(--border)" strokeWidth="1" />
            <rect x="24" y="68" width="96" height="62" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="72" y="103" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Incoming API</text>
            <path d="M 120 99 L 164 99" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="164" y="68" width="102" height="62" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="215" y="103" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="600">Routing &amp; Cache</text>
            <path d="M 266 99 L 310 99" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x="310" y="68" width="88" height="62" fill="var(--accent)" />
            <text x="354" y="103" textAnchor="middle" fill="var(--accent-contrast)" fontSize="12" fontWeight="600">Ledger Row</text>
          </svg>
          <figcaption style={{ marginTop: "0.65rem", fontSize: "0.78rem", color: "var(--text-secondary)" }}>
            Figure 1. Requests pass through validation and cache checks before creating billable provider records.
          </figcaption>
        </figure>
      )}

      {/* 04 — ULTRAMARINE: Three interlocking flat geometric forms */}
      {band === "ultramarine" && (
        <div style={{ padding: "0.5rem" }}>
          <svg viewBox="0 0 380 280" width="100%" style={{ display: "block" }} role="img" aria-label="Three interlocking flat geometric forms representing APIs, data, and delivery">
            <rect x="28" y="34" width="160" height="160" fill="#FFFFFF" />
            <circle cx="232" cy="138" r="88" fill="#102A9D" stroke="#FFFFFF" strokeWidth="3" />
            <polygon points="150,248 256,88 344,248" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            <text x="50" y="72" fill="#1736C7" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">01 · API</text>
            <text x="232" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">02 · STATE</text>
            <text x="256" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="var(--font-mono), monospace">03 · TRACE</text>
          </svg>
        </div>
      )}

      {/* 05 — INDUSTRIAL WORKSHOP: Exploded 3-plate diagram (Interface, Processing, Storage) */}
      {band === "industrial" && (
        <div
          className="gel-surface"
          style={{ padding: "1.2rem" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
            <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
              EXPLODED STACK · 3 PLATES
            </span>
            <button
              type="button"
              onClick={() => setWorkshopSplit((v) => !v)}
              className="gel-chip font-mono"
              style={{ fontSize: "0.71rem", cursor: "pointer" }}
            >
              {workshopSplit ? "Collapse plates" : "Separate plates"}
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: workshopSplit ? "1.1rem" : "0.4rem", transition: "gap 300ms ease" }}>
            {[
              { name: "Interface", detail: "Django REST / WebSockets", accent: true },
              { name: "Processing", detail: "Routing · Retries · Celery", accent: false },
              { name: "Storage", detail: "PostgreSQL · MySQL · Redis", accent: false }
            ].map((plate, i) => (
              <div
                key={plate.name}
                onClick={() => setWorkshopSplit((v) => !v)}
                style={{
                  padding: "0.75rem 1rem",
                  border: `1.5px solid ${plate.accent ? "var(--accent)" : "var(--border-strong)"}`,
                  background: "var(--surface)",
                  transform: workshopSplit ? `translateX(${i * 8}px)` : "translateX(0)",
                  transition: "transform 300ms ease, box-shadow 300ms ease",
                  boxShadow: workshopSplit ? "3px 3px 0 rgba(32,38,34,0.12)" : "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer"
                }}
              >
                <strong style={{ fontSize: "0.88rem" }}>{plate.name}</strong>
                <span className="font-mono" style={{ fontSize: "0.73rem", color: "var(--text-secondary)" }}>
                  {plate.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 06 — BAUHAUS BLOCKS: Red circle branching to 3 destinations + blue rectangle + yellow block */}
      {band === "bauhaus" && (
        <div
          style={{
            border: "2px solid #202020",
            background: "var(--surface-raised)",
            padding: "1.15rem",
            boxShadow: "4px 4px 0 #202020"
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "110px 1fr", gap: "1rem", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.65rem" }}>
              <div style={{ width: "84px", height: "84px", borderRadius: "9999px", background: "#B82F24", border: "2px solid #202020" }} />
              <div style={{ width: "84px", height: "34px", background: "#E9B63E", border: "2px solid #202020" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div style={{ background: "#2349B5", color: "#FFFFFF", padding: "0.55rem 0.75rem", border: "2px solid #202020", fontSize: "0.78rem", fontWeight: 700 }} className="font-mono">
                DESTINATIONS
              </div>
              <Link href="#professional-work" style={{ padding: "0.45rem 0.7rem", border: "1.5px solid #202020", color: "#202020", textDecoration: "none", fontSize: "0.82rem", fontWeight: 600 }}>
                01 · Cost Tracker
              </Link>
              <Link href="#chitchat" style={{ padding: "0.45rem 0.7rem", border: "1.5px solid #202020", color: "#202020", textDecoration: "none", fontSize: "0.82rem", fontWeight: 600 }}>
                02 · ChitChat
              </Link>
              <Link href="#portfolio-engine" style={{ padding: "0.45rem 0.7rem", border: "1.5px solid #202020", color: "#202020", textDecoration: "none", fontSize: "0.82rem", fontWeight: 600 }}>
                03 · Portfolio Engine
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 07 — SOFT PRODUCT STUDIO: Connected tactile control modules */}
      {band === "soft-studio" && (
        <div
          className="gel-surface"
          style={{
            padding: "1.25rem",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "0.75rem"
          }}
        >
          {[
            { title: "Request Gate", status: "Validated" },
            { title: "Retry & Cache", status: "Deduplicated" },
            { title: "Cost Ledger", status: "Separated" }
          ].map((mod) => (
            <div
              key={mod.title}
              style={{
                padding: "0.9rem",
                borderRadius: "14px",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                gap: "0.35rem"
              }}
            >
              <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{mod.title}</span>
              <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--accent)", fontWeight: 600 }}>
                {mod.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* 08 — COPPER ON CHARCOAL: Brushed sculptural copper form with pause control */}
      {band === "copper" && (
        <div style={{ position: "relative" }}>
          <HeroSculpture mode={copperPaused ? "still" : "auto"} />
          <button
            type="button"
            onClick={() => setCopperPaused((p) => !p)}
            className="gel-chip font-mono"
            style={{ position: "absolute", top: "0.75rem", right: "0.75rem", zIndex: 5, fontSize: "0.72rem", cursor: "pointer" }}
          >
            {copperPaused ? <Play size={11} aria-hidden="true" /> : <Pause size={11} aria-hidden="true" />}
            <span>{copperPaused ? "Resume" : "Pause"}</span>
          </button>
        </div>
      )}

      {/* 09 — MONOSPACE DOCUMENT: Readable request-response specification example */}
      {band === "monospace-doc" && (
        <div
          className="gel-surface"
          style={{ padding: "1.1rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}
        >
          <div className="font-mono" style={{ fontSize: "0.72rem", color: "var(--accent)", fontWeight: 700 }}>
            EXAMPLE · REQUEST &amp; RESPONSE
          </div>
          <pre
            className="font-mono"
            style={{
              margin: 0,
              padding: "0.75rem",
              borderRadius: "6px",
              background: "var(--surface)",
              fontSize: "0.74rem",
              lineHeight: 1.5,
              overflowX: "auto"
            }}
          >
{`POST /example/lookup  (local fixture)
{
  "request_id": "req_01",
  "mode": "live"
}

-> 200 OK
{
  "attempts": 2,
  "outcome": "succeeded_on_retry",
  "billable": true
}`}
          </pre>
        </div>
      )}

      {/* 10 — MOUNTAIN LODGE: Layered contour landscape with opposing desktop parallax */}
      {band === "mountain-lodge" && (
        <div
          className="gel-surface"
          style={{ padding: "1rem", overflow: "hidden" }}
        >
          <svg viewBox="0 0 440 260" width="100%" style={{ display: "block" }} role="img" aria-label="Layered topographical contour illustration">
            <rect width="440" height="260" fill="var(--surface)" />
            <g style={{ transform: `translateX(${(-lodgeOffset * 0.6).toFixed(1)}px)`, transition: "transform 160ms ease-out" }}>
              <path d="M -20 190 Q 80 110 175 155 T 350 120 T 470 165 L 470 265 L -20 265 Z" fill="#D8E0D8" />
            </g>
            <g style={{ transform: `translateX(${(lodgeOffset * 0.9).toFixed(1)}px)`, transition: "transform 160ms ease-out" }}>
              <path d="M -20 225 Q 95 165 210 200 T 470 180 L 470 265 L -20 265 Z" fill="#285A54" fillOpacity="0.88" />
            </g>
            <path d="M 30 232 Q 150 205 240 224 T 410 210" fill="none" stroke="#FCFAF4" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="240" cy="224" r="5" fill="#FCFAF4" />
          </svg>
        </div>
      )}
    </div>
  );
}
