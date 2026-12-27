"use client";

import React, { useState } from "react";
import { Copy, Check, ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

/**
 * Explicit contact closing section with Copy email, GitHub, and LinkedIn.
 * Zero automatic form submissions.
 */
export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <section id="contact" className="section-pad" aria-labelledby="contact-heading">
      <div className="container-shell">
        <div
          className="gel-surface"
          style={{
            padding: "clamp(1.75rem, 4vw, 3rem)",
            display: "flex",
            flexDirection: "column",
            gap: "1.35rem"
          }}
        >
          <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", textTransform: "uppercase" }}>
            Contact
          </div>

          <h2 id="contact-heading" style={{ fontSize: "clamp(1.9rem, 3.8vw, 2.85rem)", maxWidth: "24ch" }}>
            Have a question about a project?
          </h2>

          <p style={{ margin: 0, fontSize: "1.02rem", color: "var(--text-secondary)", maxWidth: "56ch", lineHeight: 1.6 }}>
            Reach out directly for Python and Django backend roles, API architecture discussions, or technical feedback.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.75rem" }}>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-primary"
              aria-label="Copy email address"
            >
              {copiedEmail ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copiedEmail ? `Copied ${profile.email}` : `Copy email (${profile.email})`}</span>
            </button>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>

            <a
              href={profile.links.resume}
              download="Nikhil_Chandurkar_Resume.pdf"
              className="btn-secondary"
            >
              <Download size={14} aria-hidden="true" />
              <span>Résumé PDF</span>
            </a>
          </div>

          <div aria-live="polite" className="font-mono" style={{ minHeight: "1.2rem", fontSize: "0.78rem", color: "var(--accent)" }}>
            {copiedEmail ? "Email copied to clipboard." : ""}
          </div>
        </div>
      </div>
    </section>
  );
}
