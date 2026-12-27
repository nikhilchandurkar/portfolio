"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Download, Share2, Sparkles } from "lucide-react";
import { profile } from "@/content/profile";
import { sharePortfolioUrl } from "@/lib/share";
import { GelBlob } from "./GelBlob";
import { AnimatedScoreCounter } from "./AnimatedScoreCounter";
import { RevealText } from "./RevealText";
import { triggerThreeGelImpulse } from "./ThreeScrollStage";

const METRIC_TARGETS = ["#projects", "#projects", "#skills", "#writing"];
const SIGNAL_INSIGHTS = [
  "33 Django URL modules: KYC, MCA, Litigation, BGV & Credit Bureau",
  "18/18 benchmark PDFs (13,801 txns) reconciled into 30-sheet Excel + JSON",
  "Multi-provider failover routing, retries & primary-identifier caching",
  "Isolated per-bank billing, error tracking & weekly usage email automation"
];

export function HeroSection() {
  const [activeMetric, setActiveMetric] = useState<number | null>(null);
  const [shared, setShared] = useState(false);
  const showAvailability =
    profile.availability.openToWork || profile.availability.openToFreelance;

  const handleShare = async () => {
    const res = await sharePortfolioUrl();
    if (res !== "failed") {
      setShared(true);
      window.setTimeout(() => setShared(false), 2000);
    }
  };

  return (
    <section id="top" aria-label="Introduction">
      <div className="container-shell">
        <div className="hero-stage">
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(0.95rem, 2.2vw, 1.45rem)" }}>
            {showAvailability && (
              <div
                className="font-mono"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.55rem",
                  fontSize: "0.76rem",
                  fontWeight: 600,
                  letterSpacing: "0.03em",
                  color: "var(--text-secondary)",
                  width: "fit-content"
                }}
              >
                <span className="availability-dot" aria-hidden="true" />
                <span>{profile.availability.badgeText}</span>
              </div>
            )}

            <RevealText
              as="h1"
              text={profile.headline}
              className="hero-title"
              immediate
              staggerMs={45}
            />

            <p className="hero-subtitle">
              {profile.subheadline}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.75rem 1.05rem",
                marginTop: "0.15rem"
              }}
            >
              <Link
                href="#projects"
                className="btn-jelly"
                onMouseEnter={() => triggerThreeGelImpulse(0.9, -0.5, "curious")}
              >
                <span>Explore Work</span>
                <span className="btn-icon-circle" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </Link>

              <a
                href={profile.links.resume}
                download="Nikhil_Chandurkar_Resume.pdf"
                className="inline-text-link"
              >
                <Download size={15} aria-hidden="true" />
                <span>Resume PDF</span>
              </a>

              <Link href="#contact" className="inline-text-link">
                <span>Contact</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleShare}
                className="gel-chip"
                style={{ cursor: "pointer", padding: "0.32rem 0.78rem", fontSize: "0.78rem" }}
              >
                {shared ? (
                  <>
                    <Check size={13} style={{ color: "#16a34a" }} aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 size={13} aria-hidden="true" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.55rem 1.25rem",
                paddingTop: "0.2rem",
                fontSize: "0.86rem",
                color: "var(--text-secondary)"
              }}
            >
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="subtle-social-link"
              >
                GitHub ↗
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="subtle-social-link"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://medium.com/@nikhilchandurkar24"
                target="_blank"
                rel="noopener noreferrer"
                className="subtle-social-link"
              >
                Medium ↗
              </a>
              <span aria-hidden="true" style={{ opacity: 0.4 }}>·</span>
              <span>{profile.location}</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%"
            }}
          >
            <GelBlob />
          </div>
        </div>

        {/* Architectural Signal Strip backed by production fintech analytics & shipped systems */}
        <div
          aria-label="Key production engineering metrics"
          onMouseLeave={() => setActiveMetric(null)}
          style={{
            borderTop: "1px solid var(--border-strong)",
            paddingTop: "1.2rem",
            paddingBottom: "0.65rem"
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "0.5rem",
              marginBottom: "1rem",
              fontSize: "0.85rem",
              color: "var(--text-secondary)"
            }}
          >
            <span style={{ fontWeight: 500 }}>
              Production fintech platforms, banking risk dashboards &amp; public engineering work.
            </span>
            <span className="font-mono" style={{ fontSize: "0.72rem", color: "var(--accent)", fontWeight: 700 }}>
              {activeMetric !== null
                ? SIGNAL_INSIGHTS[activeMetric]
                : "Select any signal to inspect ↓"}
            </span>
          </div>

          <div className="hero-score-strip">
            {profile.highlights.map((item, idx) => {
              const isSelected = activeMetric === idx;
              return (
                <button
                  key={item.label}
                  type="button"
                  className="hero-score-cell"
                  onMouseEnter={() => {
                    setActiveMetric(idx);
                    triggerThreeGelImpulse(0.25, -0.35, "curious");
                  }}
                  onClick={() => {
                    setActiveMetric(idx);
                    triggerThreeGelImpulse(0.6, -1.1, "squish");
                    const target = METRIC_TARGETS[idx];
                    if (target?.startsWith("#")) {
                      document
                        .querySelector(target)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  style={{
                    borderLeftColor: isSelected ? "var(--accent)" : undefined,
                    background: isSelected
                      ? "color-mix(in srgb, var(--accent-soft) 72%, transparent)"
                      : undefined
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <AnimatedScoreCounter value={item.value} delayMs={idx * 170} />
                    <span className="font-mono" style={{ fontSize: "0.68rem", color: "var(--text-secondary)", opacity: 0.7 }}>
                      0{idx + 1}
                    </span>
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.93rem",
                      marginTop: "0.22rem",
                      color: "var(--text-primary)",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.35rem"
                    }}
                  >
                    <span>{item.label}</span>
                    {isSelected && (
                      <Sparkles size={13} aria-hidden="true" style={{ color: "var(--accent)" }} />
                    )}
                  </div>
                  <div
                    style={{
                      fontSize: "0.79rem",
                      color: "var(--text-secondary)",
                      marginTop: "0.14rem",
                      lineHeight: 1.4
                    }}
                  >
                    {item.context}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
