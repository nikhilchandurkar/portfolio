"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { TechBrandIcon, matchTechIconKey } from "./TechIcons";

type DeliveryStep = "send" | "ack-lost" | "retry";

const DELIVERY_STEPS: Record<
  DeliveryStep,
  {
    label: string;
    state: string;
    rows: number;
    note: string;
  }
> = {
  send: {
    label: "1. Send message",
    state: "Persisted & fanned out",
    rows: 1,
    note: "Client assigns client_msg_id; Channels consumer writes to MySQL + Outbox and publishes to Redis Streams."
  },
  "ack-lost": {
    label: "2. Lose ack",
    state: "Client uncertain (timeout)",
    rows: 1,
    note: "Server saved the message, but the WebSocket ack dropped before reaching the sender."
  },
  retry: {
    label: "3. Retry",
    state: "Deduplicated (same row)",
    rows: 1,
    note: "Retry reuses the same client_msg_id; MySQL lookup returns the existing record without creating a duplicate."
  }
};

export function PersonalProjectsSection() {
  const chitchat = projects.find((p) => p.id === "realtime-chat-app");
  const [step, setStep] = useState<DeliveryStep>("send");
  const currentStep = DELIVERY_STEPS[step];

  return (
    <section id="projects" className="section-block" aria-labelledby="projects-heading">
      <div className="container-shell">
        <div className="section-label">Projects</div>
        <h2 id="projects-heading" style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.75rem)", marginBottom: "2.5rem" }}>
          Selected builds
        </h2>

        {chitchat && (
          <article className="showcase-split" style={{ marginBottom: "3.25rem", alignItems: "start" }}>
            {chitchat.image && (
              <div className="browser-frame">
                <div className="browser-chrome" aria-hidden="true">
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span className="browser-dot" />
                  <span
                    className="font-mono"
                    style={{ marginLeft: "0.5rem", fontSize: "0.7rem", color: "var(--text-secondary)" }}
                  >
                    chitchat · ws://chat
                  </span>
                </div>
                <div style={{ aspectRatio: "16 / 10", overflow: "hidden" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={chitchat.image}
                    alt={chitchat.imageAlt ?? chitchat.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center", display: "block" }}
                  />
                </div>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.75rem" }}>
                <h3 style={{ fontSize: "1.28rem" }}>{chitchat.title}</h3>
                <span className="font-mono" style={{ fontSize: "0.74rem", color: "var(--text-secondary)" }}>
                  Open source
                </span>
              </div>

              <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-secondary)" }}>
                {chitchat.summary}
              </p>

              {/* Inline interactive message lifecycle */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", paddingTop: "0.25rem" }}>
                <div className="underline-tablist" role="tablist" aria-label="Message retry lifecycle">
                  {(Object.keys(DELIVERY_STEPS) as DeliveryStep[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={step === key}
                      onClick={() => setStep(key)}
                      className="underline-tab"
                    >
                      {DELIVERY_STEPS[key].label}
                    </button>
                  ))}
                </div>

                <div className="rule-callout" style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                  <div className="font-mono" style={{ fontSize: "0.78rem", color: "var(--text-primary)" }}>
                    {currentStep.state} · DB rows: {currentStep.rows}
                  </div>
                  <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                    {currentStep.note}
                  </div>
                </div>
              </div>

              <div className="tech-inline-list" style={{ paddingTop: "0.25rem" }}>
                {chitchat.stack.map((tech) => {
                  const iconKey = matchTechIconKey(tech);
                  return (
                    <span key={tech} className="tech-inline-item font-mono">
                      {iconKey && <TechBrandIcon icon={iconKey} size={15} />}
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", paddingTop: "0.25rem" }}>
                <Link href={`/projects/${chitchat.id}`} prefetch={false} className="inline-link">
                  <span>Case study</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                {chitchat.links.repository && (
                  <a
                    href={chitchat.links.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </article>
        )}

        <article
          style={{
            paddingTop: "2rem",
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "baseline",
            gap: "0.85rem 2rem"
          }}
        >
          <div style={{ flex: "1 1 460px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "0.85rem", marginBottom: "0.4rem" }}>
              <h3 style={{ fontSize: "1.1rem" }}>Portfolio</h3>
              <span className="font-mono" style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                Next.js · TypeScript · Cloudflare Pages
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--text-secondary)", maxWidth: "58ch" }}>
              Static Next.js export with custom SVG architecture diagrams, keyboard command palette, and Light/Dark design tokens.
            </p>
          </div>

          <a
            href="https://github.com/nikhilchandurkar/portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-link"
          >
            <span>Source on GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
