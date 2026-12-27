import React from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import { MEDIUM_PROFILE_URL, mediumArticles } from "@/content/writing";

/**
 * Up to three verified personal articles authored on Medium.
 * Operates strictly offline from verified static metadata without live network calls.
 */
export function WritingSection() {
  const articles = mediumArticles.slice(0, 3);

  return (
    <section id="writing" className="section-pad" aria-labelledby="writing-heading">
      <div className="container-shell">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "1rem",
            marginBottom: "2rem"
          }}
        >
          <div>
            <div className="font-mono" style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--accent)", marginBottom: "0.35rem", textTransform: "uppercase" }}>
              Writing
            </div>
            <h2 id="writing-heading" style={{ fontSize: "clamp(1.9rem, 3.6vw, 2.75rem)" }}>
              Technical notes &amp; architecture essays
            </h2>
          </div>

          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-text-link font-mono"
            style={{ fontSize: "0.82rem" }}
          >
            <span>All articles on Medium</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div style={{ borderTop: "1px solid var(--border-strong)" }}>
          {articles.map((post, idx) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="writing-minimal-row"
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", minWidth: 0 }}>
                <span className="font-mono" style={{ fontSize: "0.78rem", color: "var(--accent)", fontWeight: 700, flexShrink: 0 }}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: "1.08rem", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.35 }}>
                    {post.title}
                  </div>
                  <p style={{ margin: "0.35rem 0 0", fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.55, maxWidth: "66ch" }}>
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="font-mono" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.76rem", color: "var(--accent)", flexShrink: 0 }}>
                <Clock size={12} aria-hidden="true" />
                <span>{post.readMins} min</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
