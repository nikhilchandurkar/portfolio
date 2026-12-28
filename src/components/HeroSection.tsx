"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { profile } from "@/content/profile";

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="top"
      className="section-block"
      aria-label="Introduction"
      style={{ paddingTop: "clamp(3.5rem, 8vw, 6rem)", paddingBottom: "clamp(3rem, 6vw, 4.5rem)" }}
    >
      <div className="container-shell">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap-reverse",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "2rem",
            marginBottom: "1.75rem"
          }}
        >
          <div style={{ flex: "1 1 460px" }}>
            <p
              className="font-mono"
              style={{
                margin: "0 0 0.7rem",
                fontSize: "0.78rem",
                color: "var(--text-secondary)",
                letterSpacing: "0.02em"
              }}
            >
              Backend Engineer · {profile.location}
            </p>
            <h1 style={{ fontSize: "clamp(2.35rem, 5.5vw, 3.4rem)", letterSpacing: "-0.035em", lineHeight: 1.06 }}>
              {profile.displayName}
            </h1>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatarUrl}
            alt={profile.displayName}
            width={88}
            height={88}
            style={{
              width: "88px",
              height: "88px",
              borderRadius: "999px",
              objectFit: "cover"
            }}
          />
        </div>

        <p
          style={{
            margin: "0 0 2rem",
            fontSize: "clamp(1.06rem, 2vw, 1.22rem)",
            lineHeight: 1.55,
            color: "var(--text-secondary)",
            maxWidth: "58ch"
          }}
        >
          I build Python and Django backends—mostly financial and banking API gateways, document OCR pipelines, and real-time messaging systems.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem 1.35rem" }}>
          <a
            href={profile.links.resume}
            download="Nikhil_Chandurkar_Resume.pdf"
            className="btn-primary"
          >
            <Download size={14} aria-hidden="true" />
            <span>Download Résumé</span>
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="btn-secondary"
            aria-label="Copy email address"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? "Copied email" : profile.email}</span>
          </button>

          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-link">
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-link">
            <span>LinkedIn</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
