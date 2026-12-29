"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { profile } from "@/content/profile";

const SIDEBAR_LINKS = [
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#freelance" },
  { label: "Writing", href: "/#writing" }
];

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
    <aside id="top" className="split-sidebar" aria-label="Introduction and navigation">
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.1rem" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.avatarUrl}
            alt={profile.displayName}
            width={44}
            height={44}
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "999px",
              objectFit: "cover",
              border: "1px solid var(--border-strong)"
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
            <span className="status-dot" aria-hidden="true" />
            <span className="font-mono" style={{ fontSize: "0.73rem", color: "var(--emerald)", fontWeight: 600 }}>
              Available for Roles &amp; Freelance
            </span>
          </div>
        </div>

        <h1
          style={{
            fontSize: "clamp(2.15rem, 3.6vw, 2.85rem)",
            letterSpacing: "-0.035em",
            lineHeight: 1.05,
            marginBottom: "0.55rem"
          }}
        >
          {profile.displayName}
        </h1>

        <div
          style={{
            fontSize: "0.98rem",
            fontWeight: 500,
            color: "var(--text-primary)",
            marginBottom: "0.85rem"
          }}
        >
          {profile.role} · {profile.location}
        </div>

        <p
          style={{
            margin: 0,
            fontSize: "0.92rem",
            lineHeight: 1.55,
            color: "var(--text-secondary)",
            maxWidth: "36ch"
          }}
        >
          {profile.headline}
        </p>

        {/* Brittany-style vertical line-indicator nav */}
        <nav className="sidebar-nav" aria-label="Section index">
          {SIDEBAR_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="sidebar-nav-link">
              <span className="sidebar-nav-line" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.95rem", marginTop: "2rem" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}>
          <a
            href={profile.links.resume}
            download="Nikhil_Chandurkar_Resume.pdf"
            className="btn-signal"
          >
            <Download size={14} aria-hidden="true" />
            <span>Résumé</span>
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="btn-secondary"
            aria-label="Copy email address"
          >
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? "Copied" : "Copy Email"}</span>
          </button>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.1rem" }}>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="inline-link">
            <span>GitHub</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-link">
            <span>LinkedIn</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a href={profile.links.leetcode} target="_blank" rel="noopener noreferrer" className="inline-link">
            <span>LeetCode</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
