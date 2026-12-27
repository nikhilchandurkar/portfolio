import React from "react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { ENABLE_PROFESSIONAL_CASE_STUDY } from "@/content/professionalCaseStudy";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        paddingTop: "2.4rem",
        paddingBottom: "3rem",
        marginTop: "1rem"
      }}
    >
      <div
        className="container-shell"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
            {/* Mini reassembled loop mark */}
            <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="10" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
              <circle cx="16" cy="6" r="2" fill="var(--accent)" />
              <circle cx="24" cy="21" r="2" fill="var(--accent)" />
              <circle cx="8" cy="21" r="2" fill="var(--accent)" />
            </svg>
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.96rem", color: "var(--text-primary)" }}>
                {profile.displayName}
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                Python backend developer · {profile.location}
              </div>
            </div>
          </div>

          <nav
            aria-label="Footer links"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              fontSize: "0.86rem",
              fontWeight: 500
            }}
          >
            {ENABLE_PROFESSIONAL_CASE_STUDY && (
              <Link href="/work/api-platform" prefetch={false} style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                API Case Study
              </Link>
            )}
            <Link href="/#personal-projects" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
              Personal Projects
            </Link>
            <Link href="/#writing" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
              Writing
            </Link>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-secondary)", textDecoration: "none" }}
            >
              GitHub
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-secondary)", textDecoration: "none" }}
            >
              LinkedIn
            </a>
          </nav>
        </div>

        <div
          style={{
            paddingTop: "1rem",
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "0.75rem",
            fontSize: "0.78rem",
            color: "var(--text-secondary)"
          }}
        >
          <span>All interactive demos run locally from synthetic or precomputed fixtures.</span>
          <span>Personal builds verified against public repositories.</span>
        </div>
      </div>
    </footer>
  );
}
