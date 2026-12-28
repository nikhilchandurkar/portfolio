import React from "react";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer style={{ paddingBlock: "2.25rem" }}>
      <div
        className="container-shell"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          fontSize: "0.84rem",
          color: "var(--text-secondary)"
        }}
      >
        <span>{profile.displayName} · {profile.location}</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
          <a href={`mailto:${profile.email}`} style={{ color: "inherit", textDecoration: "none" }}>
            {profile.email}
          </a>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
