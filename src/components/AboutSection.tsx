import React from "react";
import { MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { experienceItems } from "@/content/experience";

/**
 * Editorial About spread with monochrome portrait, oversized typography,
 * short personal introduction, and verified career & education timeline.
 */
export function AboutSection() {
  return (
    <section id="about" className="section-pad" aria-labelledby="about-heading">
      <div className="container-shell">
        <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.5rem", textTransform: "uppercase" }}>
          About
        </div>

        <h2
          id="about-heading"
          style={{
            fontSize: "clamp(2rem, 4.4vw, 3.35rem)",
            maxWidth: "22ch",
            marginBottom: "clamp(2rem, 4vw, 3rem)"
          }}
        >
          Curious about what happens behind the screen.
        </h2>

        <div className="about-editorial-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--border-strong)",
                background: "var(--surface)",
                aspectRatio: "4 / 5",
                maxWidth: "340px"
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.avatarUrl}
                alt={`${profile.displayName} monochrome portrait`}
                width={340}
                height={425}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "grayscale(100%) contrast(1.06)",
                  display: "block"
                }}
              />
            </div>

            <div className="font-mono" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.78rem", color: "var(--text-secondary)" }}>
              <MapPin size={13} aria-hidden="true" />
              <span>{profile.location}</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}>
            <p style={{ margin: 0, fontSize: "1.12rem", lineHeight: 1.65, color: "var(--text-primary)", maxWidth: "58ch" }}>
              I&apos;m Nikhil Chandurkar — a Python backend developer focused on Django REST APIs, database performance, and systems that make retries, caches, and asynchronous queues inspectable.
            </p>

            <p style={{ margin: 0, fontSize: "0.97rem", lineHeight: 1.65, color: "var(--text-secondary)", maxWidth: "58ch" }}>
              {profile.githubBio} Outside day-to-day API work, I write long-form technical notes on B-Tree internals, HTTP semantics, and Redis caching, and build small interactive tools to test failure modes in the open.
            </p>

            {/* Concise Career & Education Timeline */}
            <div style={{ borderTop: "1px solid var(--border-strong)", paddingTop: "1.25rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              {experienceItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(120px, 0.32fr) minmax(0, 0.68fr)",
                    gap: "0.75rem",
                    paddingBottom: "0.85rem",
                    borderBottom: "1px solid var(--border)"
                  }}
                >
                  <div className="font-mono" style={{ fontSize: "0.76rem", color: "var(--accent)", fontWeight: 600 }}>
                    {item.period}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.96rem", color: "var(--text-primary)" }}>
                      {item.role}
                    </div>
                    <div style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginTop: "0.15rem" }}>
                      {item.organization} · {item.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
