"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, RotateCcw } from "lucide-react";
import { HeroSculpture } from "./HeroSculpture";
import { TechBrandIcon, matchTechIconKey } from "./TechIcons";
import { useAtmosphere } from "./AtmosphereProvider";

interface ChatFlowEvent {
  step: string;
  detail: string;
}

function ChitChatRetryDemo() {
  const MESSAGE_TEXT = "Meet at six?";
  const MESSAGE_ID = "msg_7f2a";

  const [phase, setPhase] = useState<"idle" | "sent" | "lost_ack" | "retried">("idle");
  const [events, setEvents] = useState<ChatFlowEvent[]>([
    {
      step: "Ready",
      detail: `Composer holds "${MESSAGE_TEXT}" with client_msg_id=${MESSAGE_ID}.`
    }
  ]);

  const handleSend = () => {
    setPhase("sent");
    setEvents([
      { step: "1 · Client send", detail: `Sent ${MESSAGE_ID} ("${MESSAGE_TEXT}") over ws/chat/.` },
      { step: "2 · Server save", detail: `MySQL persisted ${MESSAGE_ID} and recorded outbox event.` },
      { step: "3 · Ack", detail: `Sender received ack for ${MESSAGE_ID}; recipient sees message.` }
    ]);
  };

  const handleLoseAck = () => {
    setPhase("lost_ack");
    setEvents([
      { step: "1 · Client send", detail: `Sent ${MESSAGE_ID} ("${MESSAGE_TEXT}") over ws/chat/.` },
      { step: "2 · Server save", detail: `MySQL saved ${MESSAGE_ID} and delivered to Meera.` },
      { step: "3 · Dropped ack", detail: `Connection dropped before Aarav received the acknowledgement.` }
    ]);
  };

  const handleRetry = () => {
    setPhase("retried");
    setEvents([
      { step: "1 · Client send", detail: `Sent ${MESSAGE_ID} ("${MESSAGE_TEXT}") over ws/chat/.` },
      { step: "2 · Dropped ack", detail: `Aarav saw no ack and retried with the same client_msg_id=${MESSAGE_ID}.` },
      { step: "3 · Deduplicated", detail: `Sequential lookup matched existing ${MESSAGE_ID}; earlier record returned without duplicate row.` }
    ]);
  };

  const handleReset = () => {
    setPhase("idle");
    setEvents([
      {
        step: "Ready",
        detail: `Composer holds "${MESSAGE_TEXT}" with client_msg_id=${MESSAGE_ID}.`
      }
    ]);
  };

  const recipientHasMessage = phase === "sent" || phase === "lost_ack" || phase === "retried";
  const senderStatus =
    phase === "idle"
      ? "Draft ready"
      : phase === "sent"
        ? "Delivered (ack received)"
        : phase === "lost_ack"
          ? "Uncertain (no ack)"
          : "Confirmed on retry (1 row)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
        <span className="font-mono" style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--accent)" }}>
          LOCAL SIMULATION · ID: {MESSAGE_ID}
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          <button type="button" onClick={handleSend} className="btn-primary" style={{ padding: "0.38rem 0.78rem", fontSize: "0.78rem" }}>
            Send
          </button>
          <button type="button" onClick={handleLoseAck} className="btn-secondary" style={{ padding: "0.38rem 0.78rem", fontSize: "0.78rem" }}>
            Lose acknowledgement
          </button>
          <button type="button" onClick={handleRetry} className="btn-secondary" style={{ padding: "0.38rem 0.78rem", fontSize: "0.78rem" }}>
            Retry
          </button>
          <button type="button" onClick={handleReset} className="btn-secondary" style={{ padding: "0.38rem 0.72rem", fontSize: "0.78rem" }} aria-label="Reset ChitChat simulation">
            <RotateCcw size={12} aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "0.75rem" }}>
        <div style={{ padding: "0.85rem", borderRadius: "var(--radius-control)", border: "1px solid var(--border)", background: "var(--surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "0.55rem" }}>
            <strong>Aarav (Sender)</strong>
            <span className="font-mono" style={{ color: phase === "lost_ack" ? "var(--accent)" : "var(--text-secondary)", fontSize: "0.7rem" }}>
              {senderStatus}
            </span>
          </div>
          <div
            style={{
              padding: "0.55rem 0.75rem",
              borderRadius: "var(--radius-control)",
              background: phase === "idle" ? "var(--surface-raised)" : "var(--accent-soft)",
              border: `1px solid ${phase === "idle" ? "var(--border)" : "var(--accent)"}`,
              fontSize: "0.86rem"
            }}
          >
            <div>{MESSAGE_TEXT}</div>
            <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
              {MESSAGE_ID}
            </div>
          </div>
        </div>

        <div style={{ padding: "0.85rem", borderRadius: "var(--radius-control)", border: "1px solid var(--border)", background: "var(--surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "0.55rem" }}>
            <strong>Meera (Recipient)</strong>
            <span className="font-mono" style={{ color: "var(--text-secondary)", fontSize: "0.7rem" }}>
              {recipientHasMessage ? "1 message stored" : "Waiting"}
            </span>
          </div>
          {recipientHasMessage ? (
            <div
              style={{
                padding: "0.55rem 0.75rem",
                borderRadius: "var(--radius-control)",
                background: "var(--surface-raised)",
                border: "1px solid var(--border-strong)",
                fontSize: "0.86rem"
              }}
            >
              <div>{MESSAGE_TEXT}</div>
              <div className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
                {MESSAGE_ID} · single record
              </div>
            </div>
          ) : (
            <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", padding: "0.55rem 0" }}>
              No message received yet.
            </div>
          )}
        </div>
      </div>

      <ol
        style={{
          margin: 0,
          padding: 0,
          listStyle: "none",
          display: "flex",
          flexDirection: "column",
          gap: "0.38rem"
        }}
      >
        {events.map((ev) => (
          <li
            key={ev.step}
            className="font-mono"
            style={{
              padding: "0.48rem 0.72rem",
              borderRadius: "var(--radius-control)",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              fontSize: "0.75rem",
              color: "var(--text-secondary)"
            }}
          >
            <strong style={{ color: "var(--text-primary)" }}>{ev.step}:</strong> {ev.detail}
          </li>
        ))}
      </ol>

      <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--text-secondary)" }}>
        Note: Concurrent retries arriving simultaneously require a dedicated race-condition test before claiming guaranteed deduplication.
      </p>
    </div>
  );
}

function subscribeNoop() {
  return () => {};
}

let cachedWebglSupport: boolean | null = null;
function getWebglSnapshot(): boolean {
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const canvas = document.createElement("canvas");
    cachedWebglSupport = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    cachedWebglSupport = false;
  }
  return cachedWebglSupport;
}

function getWebglServerSnapshot(): boolean {
  return true;
}

function PortfolioEngineComparison() {
  const { atmosphere } = useAtmosphere();
  const [previewMode, setPreviewMode] = useState<"live" | "svg" | "still">("svg");
  const webglAvailable = useSyncExternalStore(
    subscribeNoop,
    getWebglSnapshot,
    getWebglServerSnapshot
  );

  const effectiveMode =
    atmosphere.prefersReducedMotion && previewMode === "live"
      ? "still"
      : previewMode;

  const explanation =
    effectiveMode === "live"
      ? "Live glass renders the 3D mesh, rim lights, and orbiting data particles via Three.js in a local preview without altering your global theme settings."
      : effectiveMode === "svg"
        ? "SVG mode keeps the exact same loop geometry and palette using a lightweight inline vector path with gentle CSS breathing."
        : "Still mode freezes all motion for reduced-motion preferences, battery saving, or zero-JS environments while preserving the full visual form.";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
        <div className="filter-bar" role="group" aria-label="Sculpture rendering comparison mode">
          <button
            type="button"
            className="filter-btn"
            disabled={!webglAvailable || atmosphere.prefersReducedMotion}
            aria-pressed={effectiveMode === "live"}
            onClick={() => setPreviewMode("live")}
            style={{ opacity: !webglAvailable || atmosphere.prefersReducedMotion ? 0.5 : 1 }}
          >
            Live glass
          </button>
          <button
            type="button"
            className="filter-btn"
            aria-pressed={effectiveMode === "svg"}
            onClick={() => setPreviewMode("svg")}
          >
            SVG
          </button>
          <button
            type="button"
            className="filter-btn"
            aria-pressed={effectiveMode === "still"}
            onClick={() => setPreviewMode("still")}
          >
            Still
          </button>
        </div>

        {!webglAvailable && (
          <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
            WebGL unavailable — SVG &amp; Still active
          </span>
        )}
      </div>

      <div
        style={{
          borderRadius: "var(--radius-control)",
          border: "1px solid var(--border)",
          background: "var(--surface)",
          overflow: "hidden"
        }}
      >
        <HeroSculpture mode={effectiveMode} compact />
      </div>

      <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
        {explanation}
      </p>
    </div>
  );
}

interface TreeChapter {
  id: string;
  num: string;
  title: string;
  question: string;
  answer: string;
  skills: string[];
  links: { label: string; href: string }[];
  renderInteractive: () => React.ReactNode;
}

export function PersonalProjectTree() {
  const { atmosphere } = useAtmosphere();
  const band = atmosphere.timeBand;

  const chapters = useMemo<TreeChapter[]>(
    () => [
      {
        id: "chitchat",
        num: "01",
        title: "ChitChat",
        question: "What happens when a message is retried?",
        answer:
          "The Django Channels consumer verifies room membership, checks client_msg_id before inserting into MySQL, writes an outbox record, and fans out via Redis Streams and Celery.",
        skills: ["Python", "Django Channels", "MySQL", "Redis", "Celery"],
        links: [
          {
            label: "WebSocket consumer",
            href: "https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/realtime/consumers.py"
          },
          {
            label: "Message model",
            href: "https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/messages_app/models.py"
          },
          {
            label: "Outbox model",
            href: "https://github.com/nikhilchandurkar/chat-app/blob/main/django_server/apps/outbox/models.py"
          }
        ],
        renderInteractive: () => <ChitChatRetryDemo />
      },
      {
        id: "portfolio-engine",
        num: "02",
        title: "Portfolio engine",
        question: "How does the artwork survive a slow device?",
        answer:
          "The page paints the inline SVG loop immediately, swaps in WebGL only after a valid frame renders, restores SVG on context loss, and locks motion when reduced motion or low quality is active.",
        skills: ["React", "TypeScript", "Docker", "GitHub Actions"],
        links: [
          {
            label: "Portfolio source",
            href: "https://github.com/nikhilchandurkar/portfolio"
          }
        ],
        renderInteractive: () => <PortfolioEngineComparison />
      }
    ],
    []
  );

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;
    const measure = () => {
      rafId = 0;
      const targetY = window.innerHeight * 0.42;
      let bestIdx = 0;
      let bestDist = Infinity;
      sectionRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerDist = Math.abs(rect.top - targetY);
        if (centerDist < bestDist) {
          bestDist = centerDist;
          bestIdx = idx;
        }
      });
      setActiveIndex(bestIdx);
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters.length]);

  const progressPct =
    chapters.length > 1 ? Math.round((activeIndex / (chapters.length - 1)) * 100) : 100;

  const isHorizontalIndexTheme = band === "ultramarine" || band === "soft-studio" || band === "newsprint";

  return (
    <section
      id="personal-projects"
      className={`section-pad tree-theme-${band}`}
      aria-labelledby="personal-projects-heading"
    >
      <div className="container-shell">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "1.75rem" }}>
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.35rem", textTransform: "uppercase" }}>
              Personal projects
            </div>
            <h2 id="personal-projects-heading" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)" }}>
              Independent builds &amp; interactive traces
            </h2>
          </div>

          <a href="#writing" className="mobile-skip-writing font-mono" style={{ fontSize: "0.78rem", color: "var(--accent)", textDecoration: "none" }}>
            Skip to Writing ↓
          </a>
        </div>

        {/* Horizontal stepped index for Ultramarine, Soft Studio, Newsprint, and Mobile */}
        <nav
          className={`tree-mobile-nav ${isHorizontalIndexTheme ? "always-visible-desktop" : ""}`}
          aria-label="Personal projects index"
        >
          {chapters.map((ch, idx) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              aria-current={activeIndex === idx ? "location" : undefined}
              className="tree-mobile-pill font-mono"
            >
              {ch.num} · {ch.title}
            </a>
          ))}
        </nav>

        {/* Desktop 12-col tree grid */}
        <div className={`project-tree-grid ${isHorizontalIndexTheme ? "is-single-stream" : ""}`}>
          {!isHorizontalIndexTheme && (
            <aside className="project-tree-sidebar">
              <div className="project-tree-sticky">
                {/* Theme-specific vertical spine (Swiss red rule, Night Transit, Industrial schematic, Monospace bracket, Mountain contour) */}
                {band === "mountain-lodge" ? (
                  <svg className="tree-contour-svg" viewBox="0 0 24 220" width="24" height="220" aria-hidden="true">
                    <path d="M 12 8 Q 22 60 8 110 T 14 212" fill="none" stroke="var(--accent)" strokeWidth="2" />
                  </svg>
                ) : (
                  <div aria-hidden="true" className="tree-trunk-track">
                    <div className="tree-trunk-fill" style={{ height: `${progressPct}%` }} />
                  </div>
                )}

                <ol className="tree-index-list">
                  {chapters.map((ch, idx) => {
                    const isActive = activeIndex === idx;
                    const isCompleted = idx <= activeIndex;
                    return (
                      <li key={ch.id} className="tree-index-item">
                        <span
                          aria-hidden="true"
                          className={`tree-node-dot ${band === "industrial" && idx === 1 ? "is-square" : ""}`}
                          style={{
                            width: isActive ? "14px" : "8px",
                            height: isActive ? "14px" : "8px",
                            background: isCompleted ? "var(--accent)" : "var(--page-bg)",
                            border: "2px solid var(--accent)"
                          }}
                        />
                        <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true" style={{ flexShrink: 0 }}>
                          <path
                            d="M 0 8 Q 10 8 22 8"
                            stroke={isCompleted ? "var(--accent)" : "var(--border-strong)"}
                            strokeWidth="1.5"
                            fill="none"
                          />
                        </svg>
                        <a
                          href={`#${ch.id}`}
                          aria-current={isActive ? "location" : undefined}
                          style={{
                            display: "inline-flex",
                            alignItems: "baseline",
                            gap: "0.45rem",
                            color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                            fontWeight: isActive ? 700 : 500,
                            textDecoration: isActive ? "underline" : "none",
                            textUnderlineOffset: "4px",
                            fontSize: "0.95rem"
                          }}
                        >
                          <span className={`font-mono ${band === "swiss-grid" ? "swiss-outline-num" : ""}`} style={{ fontSize: band === "swiss-grid" ? "1.15rem" : "0.78rem", color: "var(--accent)" }}>
                            {ch.num}
                          </span>
                          <span>{ch.title}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>

                <div style={{ marginTop: "1.5rem", paddingLeft: "2.2rem" }}>
                  <Link href="#writing" className="inline-text-link font-mono" style={{ fontSize: "0.8rem" }}>
                    <span>Read my notes</span>
                    <ArrowDown size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          )}

          {/* Right articles */}
          <div className="project-tree-articles">
            {chapters.map((ch, idx) => {
              const isWarmWhitePoster = band === "ultramarine" && idx % 2 === 1;
              return (
                <article
                  key={ch.id}
                  id={ch.id}
                  ref={(el) => {
                    sectionRefs.current[idx] = el;
                  }}
                  className={`project-chapter-article ${isWarmWhitePoster ? "ultramarine-warm-white" : ""}`}
                >
                  {/* Theme-specific chapter ornament */}
                  {band === "bauhaus" && (
                    <div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                      {idx === 0 ? (
                        <>
                          <span style={{ width: "16px", height: "16px", borderRadius: "9999px", border: "2px solid #202020", background: "#B82F24" }} />
                          <span style={{ width: "16px", height: "16px", borderRadius: "9999px", border: "2px solid #202020", background: "#2349B5" }} />
                        </>
                      ) : (
                        <span style={{ display: "inline-grid", placeItems: "center", width: "22px", height: "22px", border: "2px solid #202020", background: "#E9B63E" }}>
                          <span style={{ width: "10px", height: "10px", border: "2px solid #202020", background: "#FFFFFF" }} />
                        </span>
                      )}
                    </div>
                  )}

                  {band === "ultramarine" && (
                    <span className="ultramarine-poster-num font-mono" aria-hidden="true">
                      {ch.num}
                    </span>
                  )}

                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.65rem", position: "relative", zIndex: 1 }}>
                    <span className="font-mono" style={{ fontSize: "0.85rem", fontWeight: 700, color: isWarmWhitePoster ? "#1736C7" : "var(--accent)" }}>
                      {ch.num}
                    </span>
                    <h3 style={{ fontSize: "clamp(1.5rem, 2.6vw, 2rem)", color: isWarmWhitePoster ? "#102A9D" : undefined }}>
                      {ch.title}
                    </h3>
                  </div>

                  <p style={{ margin: 0, fontSize: "1.08rem", color: isWarmWhitePoster ? "#102A9D" : "var(--text-primary)", fontWeight: 500, position: "relative", zIndex: 1 }}>
                    {ch.question}
                  </p>

                  {/* Interactive Preview Area */}
                  <div
                    className="gel-surface"
                    style={{
                      padding: "clamp(1rem, 2.2vw, 1.35rem)",
                      minHeight: "300px",
                      position: "relative",
                      zIndex: 1
                    }}
                  >
                    {ch.renderInteractive()}
                  </div>

                  <p style={{ margin: 0, fontSize: "0.95rem", color: isWarmWhitePoster ? "#1E3A8A" : "var(--text-secondary)", lineHeight: 1.65 }}>
                    {ch.answer}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.45rem" }}>
                    {ch.skills.map((skill) => {
                      const iconKey = matchTechIconKey(skill);
                      return (
                        <span key={skill} className="gel-chip font-mono" style={{ fontSize: "0.73rem" }}>
                          {iconKey && <TechBrandIcon icon={iconKey} size={15} />}
                          <span>{skill}</span>
                        </span>
                      );
                    })}
                  </div>

                  <div className="font-mono" style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", fontSize: "0.78rem" }}>
                    {ch.links.map((lnk) => (
                      <a
                        key={lnk.href}
                        href={lnk.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-text-link"
                        style={{ fontSize: "0.78rem", color: isWarmWhitePoster ? "#1736C7" : undefined }}
                      >
                        <span>{lnk.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
