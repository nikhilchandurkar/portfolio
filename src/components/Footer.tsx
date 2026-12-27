import React from "react";
import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        paddingTop: "2.4rem",
        paddingBottom: "4rem",
        marginTop: "2rem"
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
          <div>
            <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-primary)" }}>
              {profile.displayName}
            </div>
            <div style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
              {profile.role} · {profile.location}
            </div>
          </div>

          <nav
            aria-label="Footer links"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.95rem",
              fontSize: "0.875rem",
              fontWeight: 500
            }}
          >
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
            <a
              href={profile.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-secondary)", textDecoration: "none" }}
            >
              LeetCode
            </a>
            <a
              href="https://medium.com/@nikhilchandurkar24"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-secondary)", textDecoration: "none" }}
            >
              Medium
            </a>
            <a
              href={profile.links.kaggle}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-secondary)", textDecoration: "none" }}
            >
              Kaggle
            </a>
            <a
              href={profile.links.resume}
              download="Nikhil_Chandurkar_Resume.pdf"
              style={{ color: "var(--text-secondary)", textDecoration: "none" }}
            >
              Resume PDF
            </a>
            <Link
              href="/#contact"
              style={{ color: "var(--text-secondary)", textDecoration: "none" }}
            >
              Contact
            </Link>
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
            fontSize: "0.8rem",
            color: "var(--text-secondary)"
          }}
        >
          <span>Theme adapts automatically to your local browser time (Morning · Day · Evening · Night).</span>
          <span>All project work verified against public repositories and resume records.</span>
        </div>
      </div>
    </footer>
  );
}
