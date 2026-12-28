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
    <section id="top" className="section-block" aria-label="Introduction">
      <div className="container-shell">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap-reverse",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1.5rem",
            marginBottom: "1.25rem"
          }}
        >
          <div style={{ flex: "1 1 380px" }}>
            <h1 style={{ fontSize: "clamp(1.85rem, 3.8vw, 2.35rem)", marginBottom: "0.4rem" }}>
              {profile.displayName}
            </h1>
            <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--text-secondary)" }}>
              Backend Engineer · {profile.location}
            </p>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatarUrl}
            alt={profile.displayName}
            width={72}
            height={72}
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "12px",
              objectFit: "cover",
              border: "1px solid var(--border)"
            }}
          />
        </div>

        <p style={{ margin: "0 0 1.4rem", fontSize: "1.06rem", color: "var(--text-primary)", maxWidth: "62ch" }}>
          I build Python and Django backends—mostly financial and banking API gateways, document OCR pipelines, and real-time messaging systems.
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.65rem 1.1rem" }}>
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
